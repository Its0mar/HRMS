using Asp.Versioning;
using HRMS.Api.Contracts.Auth;
using HRMS.Application.Abstractions.Messaging;
using HRMS.Application.Features.Authentication.ChangePassword;
using HRMS.Application.Features.Authentication.Login;
using HRMS.Application.Features.Authentication.Logout;
using HRMS.Application.Features.Authentication.RefreshToken;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace HRMS.Api.Controllers;

[ApiController]
[ApiVersion(1)]
public sealed class AuthController(ICommandDispatcher dispatcher) : ApiController
{
    private const string RefreshTokenCookieName = "refreshToken";


    /// <summary>
    /// Authenticates a user with email/username and password.
    /// </summary>
    /// <remarks>
    /// On success, returns an access token (JWT) and sets an HTTP-only secure 'refreshToken' cookie.
    /// Rate limited to 5 attempts per minute per IP.
    /// </remarks>
    /// <response code="200">Returns user profile and JWT access token.</response>
    /// <response code="400">If validation fails or credentials are invalid.</response>
    /// <response code="429">If rate limit (5 attempts/min) is exceeded.</response>
    [EnableRateLimiting("login-limiter")]
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request, CancellationToken cancellationToken)
    {
        var command = new LoginCommand(request.Identifier, request.Password);
        var result = await dispatcher.SendAsync(command, cancellationToken);
        return result.Match<IActionResult>(
            response =>
            {
                SetRefreshTokenCookie(response.RefreshToken, response.RefreshTokenExpiresAt);
                return Ok(new AuthResponse(response.User, response.AccessToken));
            },
            Problem);
    }


    /// <summary>
    /// Issues a new JWT access token using the HTTP-only refresh token cookie.
    /// </summary>
    /// <remarks>
    /// The browser must send the 'refreshToken' cookie with this request (CORS withCredentials: true).
    /// </remarks>
    /// <response code="200">Returns a new access token.</response>
    /// <response code="401">If the refresh token is missing, expired, or revoked.</response>
    [HttpPost("refresh")]
    public async Task<IActionResult> Refresh(CancellationToken cancellationToken)
    {
        if (!Request.Cookies.TryGetValue(RefreshTokenCookieName, out var refreshToken))
        {
            return Unauthorized();
        }
        var result = await dispatcher.SendAsync(new RefreshTokenCommand(refreshToken), cancellationToken);
        return result.Match<IActionResult>(
            response =>
            {
                SetRefreshTokenCookie(response.RefreshToken, response.RefreshTokenExpiresAt);
                return Ok(new { response.AccessToken });
            },
            Problem);
    }

    /// <summary>
    /// Logs out the user by revoking the refresh token and deleting the cookie.
    /// </summary>
    /// <response code="204">Logged out successfully.</response>
    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout(CancellationToken cancellationToken)
    {
        var refreshToken = Request.Cookies[RefreshTokenCookieName];
        var result = await dispatcher.SendAsync(new LogoutCommand(refreshToken), cancellationToken);
        return result.Match<IActionResult>(
            _ =>
            {
                DeleteRefreshTokenCookie();
                return NoContent();
            },
            Problem);
    }

    /// <summary>
    /// Changes the password for the currently authenticated user.
    /// </summary>
    /// <response code="200">Password changed successfully.</response>
    /// <response code="400">If the old password is incorrect or new password does not meet requirements.</response>
    /// <response code="401">If not authenticated.</response>
    [Authorize]
    [HttpPost("change-password")]
    public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request, CancellationToken cancellationToken)
    {
        var command = new ChangePasswordCommand(request.OldPassword, request.NewPassword);
        var result = await dispatcher.SendAsync(command, cancellationToken);

        return result.Match<IActionResult>(
            _ => Ok(new { message = "Password updated successfully." }),
            Problem);
    }

    private void SetRefreshTokenCookie(string token, DateTime expiresAt) =>
        Response.Cookies.Append(RefreshTokenCookieName, token, CreateCookieOptions(expiresAt));
    private void DeleteRefreshTokenCookie() =>
        Response.Cookies.Delete(RefreshTokenCookieName, CreateCookieOptions());
    private static CookieOptions CreateCookieOptions(DateTime? expiresAt = null) => new()
    {
        HttpOnly = true,
        Secure = true,
        SameSite = SameSiteMode.None,
        Expires = expiresAt,
        Path = "/api/v1/auth"
    };
}