import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { CreateReportPayload, Report } from "../types/waterwatch";
import { defaultCategories } from "../data/reports";
import { useAuth } from "./AuthContext";
import { categoryService } from "../services/feature2_categoryService";
import { reportCrudService } from "../services/feature3_reportCrudService";
import { myReportService } from "../services/feature4_myReportService";
import { publicReportService } from "../services/feature5_publicReportService";

interface ReportDataContextType {
  publicReports: Report[];
  myReports: Report[];
  categories: string[];
  loadingPublic: boolean;
  loadingMy: boolean;
  error: string | null;
  refreshPublicReports: () => Promise<void>;
  refreshMyReports: () => Promise<void>;
  createReport: (values: CreateReportPayload) => Promise<Report>;
}

const ReportDataContext = createContext<ReportDataContextType>({
  publicReports: [],
  myReports: [],
  categories: defaultCategories,
  loadingPublic: false,
  loadingMy: false,
  error: null,
  refreshPublicReports: async () => {},
  refreshMyReports: async () => {},
  createReport: async () => {
    throw new Error("Context belum siap");
  },
});

export function ReportDataProvider({ children }: { children: ReactNode }) {
  const { loggedIn, user } = useAuth();
  const [publicReports, setPublicReports] = useState<Report[]>([]);
  const [myReports, setMyReports] = useState<Report[]>([]);
  const [categories, setCategories] = useState<string[]>(defaultCategories);
  const [loadingPublic, setLoadingPublic] = useState(true);
  const [loadingMy, setLoadingMy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshPublicReports = useCallback(async () => {
    setLoadingPublic(true);
    try {
      const data = await publicReportService.fetchApprovedReports();
      setPublicReports(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat laporan publik.");
    } finally {
      setLoadingPublic(false);
    }
  }, []);

  const refreshMyReports = useCallback(async () => {
    if (!loggedIn) {
      setMyReports([]);
      return;
    }
    setLoadingMy(true);
    try {
      const data = await myReportService.fetchMyReports();
      setMyReports(Array.isArray(data) ? data : []);
    } catch {
      setMyReports([]);
    } finally {
      setLoadingMy(false);
    }
  }, [loggedIn]);

  useEffect(() => {
    refreshPublicReports();
    categoryService
      .getAllCategories()
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) {
          setCategories(["Semua Kategori", ...list.map((c) => c.name)]);
        }
      })
      .catch(() => {});
  }, [refreshPublicReports]);

  useEffect(() => {
    if (loggedIn && user) {
      refreshMyReports();
    } else {
      setMyReports([]);
    }
  }, [loggedIn, user, refreshMyReports]);

  const createReport = async (values: CreateReportPayload): Promise<Report> => {
    const created = await reportCrudService.createReport(values);
    setMyReports((current) => [created, ...current]);
    return created;
  };

  return (
    <ReportDataContext.Provider
      value={{
        publicReports,
        myReports,
        categories,
        loadingPublic,
        loadingMy,
        error,
        refreshPublicReports,
        refreshMyReports,
        createReport,
      }}
    >
      {children}
    </ReportDataContext.Provider>
  );
}

export const useReportData = () => useContext(ReportDataContext);
