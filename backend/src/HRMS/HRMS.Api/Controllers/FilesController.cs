using Asp.Versioning;
using HRMS.Application.Abstractions.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace HRMS.Api.Controllers
{
    [ApiController]
    [ApiVersion(1)]
    [Route("api/v{version:apiVersion}/files")]
    public class FilesController(IFileService fileService) : ApiController
    {
        private static readonly HashSet<string> AllowedImageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
        [HttpPost("upload-image")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UploadImage(
            IFormFile file,
            [FromQuery] string folder = "organizations",
            CancellationToken cancellationToken = default)
        {
            if (file is null || file.Length == 0)
                return BadRequest("No file uploaded.");

            if (file.Length > 2 * 1024 * 1024) // 2MB limit
                return BadRequest("Image must be smaller than 2MB.");
            
            var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!AllowedImageExtensions.Contains(ext))
                return BadRequest("Invalid image format. Allowed: .jpg, .png, .webp, .svg.");
            
            await using var stream = file.OpenReadStream();
            
            var url = await fileService.UploadFileAsync(
                stream,
                file.FileName,
                folder,
                isImage: true,
                cancellationToken);

            return Ok(new { url });
        }
    }
}
