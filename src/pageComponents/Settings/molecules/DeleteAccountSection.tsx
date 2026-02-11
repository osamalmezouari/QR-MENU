"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "~/components/ui/alert-dialog";
import { useToast } from "~/components/ui/use-toast";
import { api } from "~/trpc/react";
import { format } from "date-fns";
import { AlertCircle, Trash2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert";

interface DeleteAccountSectionProps {
  initialScheduledDeletionAt: Date | null;
}

export function DeleteAccountSection({
  initialScheduledDeletionAt,
}: DeleteAccountSectionProps) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [scheduledDeletionAt, setScheduledDeletionAt] = useState<Date | null>(
    initialScheduledDeletionAt,
  );
  const [confirmText, setConfirmText] = useState("");

  const CONFIRMATION_TEXT = t(
    "settings.deleteAccount.confirmationText",
    "DELETE MY ACCOUNT",
  );
  const isConfirmTextValid = confirmText === CONFIRMATION_TEXT;

  const scheduleMutation = api.auth.scheduleAccountDeletion.useMutation({
    onSuccess: (data) => {
      setScheduledDeletionAt(new Date(data.scheduledDeletionAt));
      setConfirmText("");
      toast({
        title: t(
          "settings.deleteAccount.scheduledTitle",
          "Account Deletion Scheduled",
        ),
        description: t(
          "settings.deleteAccount.scheduledDescription",
          "Your account will be deleted on {{date}}. You can cancel this anytime before then.",
          { date: format(new Date(data.scheduledDeletionAt), "MMMM d, yyyy") },
        ),
      });
      setIsOpen(false);
    },
    onError: (error) => {
      toast({
        title: t("common.error", "Error"),
        description:
          error.message ||
          t("common.somethingWentWrong", "Something went wrong"),
        variant: "destructive",
      });
    },
  });

  const cancelMutation = api.auth.cancelAccountDeletion.useMutation({
    onSuccess: () => {
      setScheduledDeletionAt(null);
      toast({
        title: t("settings.deleteAccount.cancelledTitle", "Deletion Cancelled"),
        description: t(
          "settings.deleteAccount.cancelledDescription",
          "Your account deletion has been cancelled. Your account is now active.",
        ),
      });
      setIsCancelOpen(false);
    },
    onError: (error) => {
      toast({
        title: t("common.error", "Error"),
        description:
          error.message ||
          t("common.somethingWentWrong", "Something went wrong"),
        variant: "destructive",
      });
    },
  });

  if (scheduledDeletionAt) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>
            {t(
              "settings.deleteAccount.pendingTitle",
              "Account Deletion Scheduled",
            )}
          </AlertTitle>
          <AlertDescription>
            {t(
              "settings.deleteAccount.pendingDescription",
              "Your account is scheduled for deletion on {{date}}. After this date, all your data will be permanently removed.",
              { date: format(new Date(scheduledDeletionAt), "MMMM d, yyyy") },
            )}
          </AlertDescription>
        </Alert>

        <AlertDialog open={isCancelOpen} onOpenChange={setIsCancelOpen}>
          <AlertDialogTrigger asChild>
            <Button variant="outline" className="w-full">
              {t(
                "settings.deleteAccount.cancelButton",
                "Cancel Account Deletion",
              )}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {t(
                  "settings.deleteAccount.cancelConfirmTitle",
                  "Cancel Account Deletion?",
                )}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t(
                  "settings.deleteAccount.cancelConfirmDescription",
                  "Are you sure you want to cancel the deletion of your account? Your account will remain active and all your data will be preserved.",
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>
                {t("common.cancel", "Cancel")}
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => cancelMutation.mutate()}
                disabled={cancelMutation.isLoading}
              >
                {cancelMutation.isLoading
                  ? t("common.loading", "Loading...")
                  : t(
                      "settings.deleteAccount.confirmCancelButton",
                      "Yes, Keep My Account",
                    )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="w-full">
          <Trash2 className="mr-2 h-4 w-4" />
          {t("settings.deleteAccount.button", "Delete Account")}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t("settings.deleteAccount.confirmTitle", "Delete Your Account?")}
          </AlertDialogTitle>
          <AlertDialogDescription className="space-y-2">
            <p>
              {t(
                "settings.deleteAccount.confirmDescription",
                "This action will schedule your account for deletion in 90 days. After this period, all your data including:",
              )}
            </p>
            <ul className="ml-6 list-disc space-y-1 text-sm">
              <li>
                {t(
                  "settings.deleteAccount.dataMenus",
                  "All your restaurant menus",
                )}
              </li>
              <li>
                {t(
                  "settings.deleteAccount.dataDishes",
                  "All dishes and categories",
                )}
              </li>
              <li>
                {t("settings.deleteAccount.dataImages", "All uploaded images")}
              </li>
              <li>
                {t(
                  "settings.deleteAccount.dataSettings",
                  "Account settings and preferences",
                )}
              </li>
            </ul>
            <p className="font-semibold text-destructive">
              {t(
                "settings.deleteAccount.confirmWarning",
                "This action cannot be undone after the 90-day period expires.",
              )}
            </p>
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Confirmation Input Section */}
        <div className="space-y-3 py-4">
          <Label htmlFor="confirm-delete" className="text-sm font-medium">
            {t(
              "settings.deleteAccount.confirmInputLabel",
              'Type "{{confirmationText}}" to confirm',
              {
                confirmationText: CONFIRMATION_TEXT,
              },
            )}
          </Label>
          <Input
            id="confirm-delete"
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder={t(
              "settings.deleteAccount.confirmInputPlaceholder",
              "Type confirmation text here",
            )}
            className="w-full"
            autoComplete="off"
          />
          {confirmText && !isConfirmTextValid && (
            <p className="text-sm text-destructive">
              {t(
                "settings.deleteAccount.confirmationMismatch",
                "Text does not match. Please type exactly: {{confirmationText}}",
                {
                  confirmationText: CONFIRMATION_TEXT,
                },
              )}
            </p>
          )}
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setConfirmText("")}>
            {t("common.cancel", "Cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => scheduleMutation.mutate()}
            disabled={scheduleMutation.isLoading || !isConfirmTextValid}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
          >
            {scheduleMutation.isLoading
              ? t("common.loading", "Loading...")
              : t(
                  "settings.deleteAccount.confirmButton",
                  "Yes, Schedule Deletion",
                )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
