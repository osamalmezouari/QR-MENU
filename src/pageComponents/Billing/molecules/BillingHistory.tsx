"use client";

import { api } from "~/trpc/react";
import { useUserSubscription } from "~/shared/hooks/useUserSubscription";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Download, ExternalLink, Search, Receipt } from "lucide-react";
import { useTranslation } from "react-i18next";

export function BillingHistory() {
  const { t } = useTranslation();
  const { isSubscribed } = useUserSubscription();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: transactions, isLoading } =
    api.payments.getTransactionHistory.useQuery(undefined, {
      enabled: isSubscribed,
    });

  if (!isSubscribed) {
    return null;
  }

  const formatDate = (date: Date | null | undefined) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatAmount = (amount: number, currency: string) => {
    // Amount is in cents, convert to dollars
    const formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
    });
    return formatter.format(amount / 100);
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "success":
      case "completed":
        return (
          <span className="inline-flex rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
            Success
          </span>
        );
      case "processing":
      case "pending":
        return (
          <span className="inline-flex rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
            Processing
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
            Failed
          </span>
        );
      default:
        return (
          <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
            {status}
          </span>
        );
    }
  };

  const filteredTransactions = transactions?.filter((tx) => {
    const matchesSearch = tx.planType
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      tx.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleExportCSV = () => {
    if (!filteredTransactions || filteredTransactions.length === 0) return;

    const headers = [
      "Date",
      "Plan",
      "Amount",
      "Status",
      "Period Start",
      "Period End",
    ];
    const rows = filteredTransactions.map((tx) => [
      formatDate(tx.createdAt),
      tx.planType,
      formatAmount(tx.amount, tx.currency),
      tx.status,
      formatDate(tx.billingPeriodStart),
      formatDate(tx.billingPeriodEnd),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `billing-history-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-900">
      <div className="flex flex-col gap-4 border-b p-6 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <Receipt className="h-5 w-5" />
          {t("billing.billingHistory", "Billing History")}
        </h3>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-40 pl-9"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-md border border-gray-200 bg-white px-3 text-sm dark:border-gray-700 dark:bg-gray-800"
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            disabled={
              !filteredTransactions || filteredTransactions.length === 0
            }
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>
      <div className="p-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <svg
              className="h-8 w-8 animate-spin text-gray-400"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
        ) : !filteredTransactions || filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Receipt className="mb-2 h-12 w-12 text-gray-300" />
            <p className="text-gray-500">No billing history found</p>
            <p className="text-sm text-gray-400">
              Your transactions will appear here
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-sm text-gray-500">
                  <th className="pb-3 font-medium">Plan</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Period</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="border-b last:border-0">
                    <td className="py-4 font-medium capitalize">
                      {tx.planType}
                    </td>
                    <td className="py-4">
                      {formatAmount(tx.amount, tx.currency)}
                    </td>
                    <td className="py-4 text-gray-500">
                      {formatDate(tx.createdAt)}
                    </td>
                    <td className="py-4 text-sm text-gray-500">
                      {tx.billingPeriodStart && tx.billingPeriodEnd ? (
                        <>
                          {formatDate(tx.billingPeriodStart)} -{" "}
                          {formatDate(tx.billingPeriodEnd)}
                        </>
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td className="py-4">{getStatusBadge(tx.status)}</td>
                    <td className="py-4 text-right">
                      {tx.invoiceUrl ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(tx.invoiceUrl!, "_blank")}
                          className="flex items-center gap-1"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Invoice
                        </Button>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
