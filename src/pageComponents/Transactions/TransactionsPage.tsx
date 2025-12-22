"use client";

import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { Badge } from "~/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { DashboardHeader } from "../Dashboard/molecules/Header";
import { DashboardShell } from "../Dashboard/molecules/Shell";
import { api } from "~/trpc/react";
import { Receipt } from "lucide-react";

// Helper function to format date
function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Helper function to format currency
function formatCurrency(
  amount: string | undefined,
  currencyCode: string | undefined,
): string {
  if (!amount) return "N/A";
  const numAmount = parseFloat(amount) / 100; // Paddle stores in cents
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode || "USD",
  }).format(numAmount);
}

// Helper function to get status badge variant
function getStatusBadgeVariant(
  status: string,
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "completed":
    case "paid":
      return "default";
    case "pending":
    case "billed":
      return "secondary";
    case "canceled":
    case "past_due":
      return "destructive";
    default:
      return "outline";
  }
}

export const TransactionsPage = () => {
  const { t } = useTranslation();
  const { data: transactions, isLoading } =
    api.payments.getUserTransactions.useQuery();

  return (
    <DashboardShell className="flex-1">
      <DashboardHeader
        heading={t("transactions.heading", "Transactions")}
        text={t(
          "transactions.description",
          "View your payment history and invoices.",
        )}
      />
      <div className="flex justify-start">
        {isLoading ? (
          <Card className="w-full border-border bg-card">
            <CardHeader className="pb-3">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="mt-2 h-4 w-64" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </CardContent>
          </Card>
        ) : transactions && transactions.length > 0 ? (
          <Card className="w-full border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold">
                {t("transactions.paymentHistory", "Payment History")}
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                {t(
                  "transactions.historyDescription",
                  "All your payments and invoices from Paddle.",
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("transactions.date", "Date")}</TableHead>
                    <TableHead>
                      {t("transactions.invoice", "Invoice")}
                    </TableHead>
                    <TableHead>
                      {t("transactions.product", "Product")}
                    </TableHead>
                    <TableHead>{t("transactions.status", "Status")}</TableHead>
                    <TableHead className="text-right">
                      {t("transactions.amount", "Amount")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="font-medium">
                        {formatDate(tx.billedAt ?? tx.createdAt)}
                      </TableCell>
                      <TableCell>
                        {tx.invoiceNumber || tx.id.slice(0, 12) + "..."}
                      </TableCell>
                      <TableCell>
                        {tx.details.lineItems[0]?.productName || "Subscription"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(tx.status)}>
                          {tx.status.charAt(0).toUpperCase() +
                            tx.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(
                          tx.details.totals?.total,
                          tx.details.totals?.currencyCode,
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : (
          <Card className="w-full max-w-xl border-border bg-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-lg font-semibold">
                  {t("transactions.noTransactions", "No transactions yet")}
                </CardTitle>
              </div>
              <CardDescription className="text-muted-foreground">
                {t(
                  "transactions.noTransactionsDescription",
                  "Your payment history will appear here once you make a purchase.",
                )}
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </DashboardShell>
  );
};

export default TransactionsPage;
