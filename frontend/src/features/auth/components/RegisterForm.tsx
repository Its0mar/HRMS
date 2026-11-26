import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Building2,
  User,
  Mail,
  Lock,
  Globe,
  MapPin,
  Upload,
  X,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { useRegister } from "../hooks/useRegister";
import { fileService } from "../services/file.service";
import {
  orgRegisterSchema,
  type OrgRegisterFormValues,
  type OrgRegisterPayload,
} from "../types";

export function RegisterForm() {
  const { mutateAsync: registerOrg, isPending, error } = useRegister();

  // Local file state for instant preview without uploading
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OrgRegisterFormValues>({
    resolver: zodResolver(orgRegisterSchema),
    defaultValues: {
      organizationName: "",
      organizationCode: "",
      organizationEmail: "",
      address: "",
      website: "",
      logoUrl: "",
      ownerUsername: "",
      ownerEmail: "",
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Handle local file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setFileError("Logo image must be smaller than 2MB.");
      return;
    }

    // Revoke old blob URL to prevent memory leaks
    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setValue("logoUrl", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Clean up object URL on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // Form submission: Upload file ONLY now, then register
  const onSubmit = async (values: OrgRegisterFormValues) => {
    try {
      let finalLogoUrl = values.logoUrl || "";

      // 1. Upload logo to Cloudinary only if a new file was chosen
      if (selectedFile) {
        setIsUploadingFile(true);
        const uploadResult = await fileService.uploadImage(selectedFile, "organizations");
        finalLogoUrl = uploadResult.url;
      }

      // 2. Prepare payload (strip confirmPassword and clean optional fields)
      const payload: OrgRegisterPayload = {
        organizationName: values.organizationName.trim(),
        organizationCode: values.organizationCode.trim().toUpperCase(),
        organizationEmail: values.organizationEmail.trim().toLowerCase(),
        address: values.address?.trim() || undefined,
        website: values.website?.trim() || undefined,
        logoUrl: finalLogoUrl || undefined,
        ownerUsername: values.ownerUsername.trim(),
        ownerEmail: values.ownerEmail.trim().toLowerCase(),
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        password: values.password,
      };

      // 3. Register Organization + Admin Account
      await registerOrg(payload);
    } catch (err) {
      console.error("Registration error:", err);
    } finally {
      setIsUploadingFile(false);
    }
  };

  // Extract server error message
  const getServerErrorMessage = () => {
    if (!error) return null;
    if (axios.isAxiosError(error)) {
      if (error.response?.data?.errors?.[0]?.description) {
        return error.response.data.errors[0].description;
      }
      if (error.response?.status === 409) {
        return "Organization code, email, or username already exists.";
      }
      return "Unable to register organization. Please try again.";
    }
    return "An unexpected error occurred.";
  };

  const serverError = getServerErrorMessage();
  const isBusy = isPending || isUploadingFile;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Server Error Alert */}
      {serverError && (
        <div className="flex items-center gap-2.5 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* SECTION 1: Organization Details */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <Building2 className="h-4 w-4 text-blue-400" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Organization Details
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Organization Name */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Organization Name <span className="text-red-400">*</span>
            </label>
            <input
              {...register("organizationName")}
              type="text"
              placeholder="Acme Corp"
              disabled={isBusy}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
            />
            {errors.organizationName && (
              <p className="mt-1 text-xs text-red-400">{errors.organizationName.message}</p>
            )}
          </div>

          {/* Organization Code */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Organization Code <span className="text-red-400">*</span>
            </label>
            <input
              {...register("organizationCode")}
              type="text"
              placeholder="ACME"
              disabled={isBusy}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm uppercase text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
            />
            {errors.organizationCode && (
              <p className="mt-1 text-xs text-red-400">{errors.organizationCode.message}</p>
            )}
          </div>

          {/* Organization Email */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Organization Email <span className="text-red-400">*</span>
            </label>
            <input
              {...register("organizationEmail")}
              type="email"
              placeholder="contact@acme.com"
              disabled={isBusy}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
            />
            {errors.organizationEmail && (
              <p className="mt-1 text-xs text-red-400">{errors.organizationEmail.message}</p>
            )}
          </div>

          {/* Website (Optional) */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Website (Optional)
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("website")}
                type="url"
                placeholder="https://acme.com"
                disabled={isBusy}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            {errors.website && (
              <p className="mt-1 text-xs text-red-400">{errors.website.message}</p>
            )}
          </div>

          {/* Address (Optional) */}
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Address (Optional)
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("address")}
                type="text"
                placeholder="123 Innovation Way, Suite 400"
                disabled={isBusy}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            {errors.address && (
              <p className="mt-1 text-xs text-red-400">{errors.address.message}</p>
            )}
          </div>
        </div>

        {/* Logo Upload with Instant Local Preview */}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Organization Logo (Optional)
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp, image/svg+xml"
            onChange={handleFileChange}
            className="hidden"
            id="logo-upload"
            disabled={isBusy}
          />

          {!previewUrl ? (
            <label
              htmlFor="logo-upload"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-700 bg-slate-950/40 p-4 transition hover:border-blue-500 hover:bg-slate-900/40"
            >
              <Upload className="h-5 w-5 text-slate-400" />
              <span className="text-xs text-slate-300">
                Choose logo image (PNG, JPG, SVG up to 2MB)
              </span>
            </label>
          ) : (
            <div className="flex items-center gap-4 rounded-lg border border-slate-800 bg-slate-950/80 p-3">
              <img
                src={previewUrl}
                alt="Logo Preview"
                className="h-12 w-12 rounded-lg object-contain bg-slate-900 border border-slate-700"
              />
              <div className="flex-1 truncate">
                <p className="truncate text-xs font-medium text-white">
                  {selectedFile?.name}
                </p>
                <p className="text-[10px] text-slate-400">
                  {selectedFile ? (selectedFile.size / 1024).toFixed(1) + " KB" : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRemoveFile}
                disabled={isBusy}
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-red-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {fileError && <p className="mt-1 text-xs text-red-400">{fileError}</p>}
        </div>
      </div>

      {/* SECTION 2: Administrator Account */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <User className="h-4 w-4 text-blue-400" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Administrator Account
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* First Name */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              First Name <span className="text-red-400">*</span>
            </label>
            <input
              {...register("firstName")}
              type="text"
              placeholder="John"
              disabled={isBusy}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
            />
            {errors.firstName && (
              <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Last Name <span className="text-red-400">*</span>
            </label>
            <input
              {...register("lastName")}
              type="text"
              placeholder="Doe"
              disabled={isBusy}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
            />
            {errors.lastName && (
              <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>
            )}
          </div>

          {/* Owner Username */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Username <span className="text-red-400">*</span>
            </label>
            <input
              {...register("ownerUsername")}
              type="text"
              placeholder="johndoe"
              disabled={isBusy}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
            />
            {errors.ownerUsername && (
              <p className="mt-1 text-xs text-red-400">{errors.ownerUsername.message}</p>
            )}
          </div>

          {/* Owner Email */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Owner Email <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("ownerEmail")}
                type="email"
                placeholder="john@acme.com"
                disabled={isBusy}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            {errors.ownerEmail && (
              <p className="mt-1 text-xs text-red-400">{errors.ownerEmail.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("password")}
                type="password"
                placeholder="••••••••"
                disabled={isBusy}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Confirm Password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("confirmPassword")}
                type="password"
                placeholder="••••••••"
                disabled={isBusy}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isBusy}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isBusy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{isUploadingFile ? "Uploading logo..." : "Creating organization..."}</span>
          </>
        ) : (
          <>
            <CheckCircle2 className="h-4 w-4" />
            <span>Create Organization & Account</span>
          </>
        )}
      </button>

      {/* Link back to Login */}
      <p className="text-center text-xs text-slate-400">
        Already registered?{" "}
        <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300">
          Sign In
        </Link>
      </p>
    </form>
  );
}