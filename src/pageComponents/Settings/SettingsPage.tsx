import { cookies } from "next/headers";
import { useServerTranslation } from "~/i18n";
import { DashboardHeader } from "../Dashboard/molecules/Header";
import { DashboardShell } from "../Dashboard/molecules/Shell";
import { ResetPasswordSettingsForm } from "./molecules/ResetPasswordSettingsForm";
import { DeleteAccountSection } from "./molecules/DeleteAccountSection";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";
import { db } from "~/server/db";
import { getUserAsAdmin } from "~/server/supabase/supabaseClient";

const SettingsPage = async () => {
  const { t } = await useServerTranslation();

  // Get auth token from cookies
  const cookieStore = cookies();
  const authToken = cookieStore.get("sb-access-token")?.value;

  let scheduledDeletionAt: Date | null = null;

  if (authToken) {
    const { user } = await getUserAsAdmin(authToken);
    if (user) {
      const profile = await db.profiles.findUnique({
        where: { id: user.id },
        select: { scheduledDeletionAt: true },
      });
      scheduledDeletionAt = profile?.scheduledDeletionAt ?? null;
    }
  }

  return (
    <DashboardShell className="flex-1">
      <DashboardHeader
        heading={t("dashboardSidenav.settings")}
        text={t("settingsPage.headerDescription")}
      />
      <div className="flex flex-col items-center gap-8">
        {/* Password Reset Section */}
        <Card className="w-full max-w-[500px]">
          <CardHeader>
            <CardTitle>{t("settings.password.title", "Password")}</CardTitle>
            <CardDescription>
              {t(
                "settings.password.description",
                "Update your account password",
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResetPasswordSettingsForm />
          </CardContent>
        </Card>

        <Separator className="w-full max-w-[500px]" />

        {/* Account Deletion Section */}
        <Card className="w-full max-w-[500px] border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">
              {t("settings.deleteAccount.title", "Danger Zone")}
            </CardTitle>
            <CardDescription>
              {t(
                "settings.deleteAccount.description",
                "Permanently delete your account and all data",
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DeleteAccountSection
              initialScheduledDeletionAt={scheduledDeletionAt}
            />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
};

export default SettingsPage;
