import { useState } from "react";
import { useFilePicker } from "use-file-picker";
import {
  type FilePickerError,
  getErrorMessagesFromFilePicker,
} from "~/utils/utils";
import { CropImageModal } from "../CropImageModal/CropImageModal";
import { Icons } from "../Icons";
import { useTranslation } from "react-i18next";
import { cn } from "~/utils/cn";
import { Button } from "../ui/button";
import { Upload } from "lucide-react";

interface EditableImageProps {
  onImageSelected: (file: Blob) => Promise<void>;
  aspectRatio: number;
  circleCrop?: boolean;
  className?: string;
  children: React.ReactNode;
  isEditing?: boolean; // If false, just renders children
  loading?: boolean;
}

export const EditableImage = ({
  onImageSelected,
  aspectRatio,
  circleCrop = false,
  className,
  children,
  isEditing = true,
  loading = false,
}: EditableImageProps) => {
  const { t } = useTranslation();
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const { openFilePicker, filesContent, plainFiles, clear, errors } =
    useFilePicker({
      readAs: "DataURL",
      accept: "image/*",
      multiple: false,
      limitFilesConfig: { max: 1 },
      maxFileSize: 50, // 50 MB to match common limits, checking validation locally usually happens in schema
    });

  const handleCropAccepted = async (file: Blob, _content: string) => {
    try {
      await onImageSelected(file);
      clear();
    } catch (error) {
      console.error("Error uploading image:", error);
    }
  };

  // Open crop modal when file is selected
  if (filesContent.length > 0 && plainFiles.length > 0 && !isCropModalOpen) {
    setIsCropModalOpen(true);
  }

  // Handle errors
  if (errors.length > 0) {
    const errorMessages = getErrorMessagesFromFilePicker(
      errors[0] as FilePickerError,
    );
    // You might want to toast these errors
    console.error(errorMessages);
    clear();
  }

  if (!isEditing) return <>{children}</>;

  return (
    <>
      <div className={cn("group relative h-full w-full", className)}>
        {children}

        {/* Overlay */}
        <div className="absolute inset-0 z-10 hidden items-center justify-center bg-black/40 transition-all group-hover:flex">
          <Button
            type="button"
            variant="secondary"
            className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openFilePicker();
            }}
            disabled={loading}
          >
            {loading ? (
              <Icons.spinner className="animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {t("common.edit", "Edit")}
          </Button>
        </div>
      </div>

      <CropImageModal
        isOpen={isCropModalOpen}
        onClose={() => {
          setIsCropModalOpen(false);
          clear();
        }}
        file={plainFiles.length > 0 ? (plainFiles[0] as File) : null}
        onCropAccepted={handleCropAccepted}
        aspectRatio={aspectRatio}
        circleCrop={circleCrop}
      />
    </>
  );
};
