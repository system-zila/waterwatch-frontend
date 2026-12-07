import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useReportData } from "../context/ReportDataContext";
import { myReportService } from "../services/feature4_myReportService";
import { Report } from "../types/waterwatch";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { AppIcon } from "../components/AppIcon";
import { VerificationBadge } from "../components/VerificationBadge";
import { StatusBadge } from "../components/StatusBadge";

export function PrivateReportDetail() {
  const { id } = useParams();
  const { loggedIn, authReady, user } = useAuth();
  const { myReports } = useReportData();
  const navigate = useNavigate();

  const decodedId = decodeURIComponent(id || "");
  const cached = myReports.find((r) => r.id === decodedId) || null;
  const [report, setReport] = useState<Report | null>(cached);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    if (!authReady) return;
    if (!loggedIn) {
      navigate("/auth", { state: { redirectTo: `/dashboard/${encodeURIComponent(decodedId)}` } });
      return;
    }
    if (cached && myReportService.canAccessPrivateReport(cached, loggedIn, user?.id, user?.role)) {
      setReport(cached);
      setLoading(false);
      return;
    }
    setLoading(true);
    myReportService
      .fetchMyReportDetail(decodedId)
      .then((data) => setReport(data))
      .catch(() => navigate("/dashboard"))
      .finally(() => setLoading(false));
  }, [authReady, loggedIn, decodedId, cached, user, navigate]);

  if (!authReady || !loggedIn) return null;
  if (loading || !report) {
    return (
      <div className="app">
        <Header />
        <main className="detail-page section">
          <div className="empty-state">
            <h3>Memuat detail laporan...</h3>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <Header />
      <main className="detail-page section">
        <button className="back-button" onClick={() => navigate("/dashboard")}>
          <AppIcon name="lucide:arrow-left" />
          Kembali ke Dashboard Saya
        </button>
        <div className="private-detail-header">
          <div>
            <div className="detail-badges">
              <span className="category-badge">{report.category}</span>
              <VerificationBadge status={report.verificationStatus} />
              {report.verificationStatus === "Disetujui" && report.handlingStatus && (
                <StatusBadge status={report.handlingStatus} />
              )}
            </div>
            <h1>{report.title}</h1>
            <p>
              <AppIcon name="lucide:map-pin" />
              {report.location}
              <span>·</span>
              <AppIcon name="lucide:calendar-days" />
              {report.createdAt}
            </p>
          </div>
          <span className="private-id">{report.id}</span>
        </div>
        <div className="detail-grid">
          <article className="detail-main">
            <div className="detail-image">
              <img src={report.image} alt={report.imageAlt} />
            </div>
            <div className="detail-content">
              <section className="private-description">
                <h2>Deskripsi laporan</h2>
                <p>{report.description}</p>
              </section>
              <div className="detail-facts">
                <div>
                  <span>Urgensi</span>
                  <strong>{report.urgency}</strong>
                </div>
                <div>
                  <span>Status verifikasi</span>
                  <VerificationBadge status={report.verificationStatus} />
                </div>
                {report.verificationStatus === "Disetujui" && report.handlingStatus && (
                  <div>
                    <span>Status penanganan</span>
                    <StatusBadge status={report.handlingStatus} />
                  </div>
                )}
              </div>
              {report.verificationStatus === "Menunggu Verifikasi" && (
                <div className="private-alert waiting">
                  <AppIcon name="lucide:clock-3" />
                  <div>
                    <strong>Sedang menunggu pemeriksaan Admin</strong>
                    <p>Status penanganan belum tersedia sebelum laporan disetujui.</p>
                  </div>
                </div>
              )}
              {report.verificationStatus === "Ditolak" && (
                <div className="private-alert rejected">
                  <AppIcon name="lucide:circle-x" />
                  <div>
                    <strong>Alasan penolakan</strong>
                    <p>{report.rejectionReason}</p>
                  </div>
                </div>
              )}
              {report.adminResponses.length > 0 && (
                <section className="admin-responses">
                  <h2>
                    <AppIcon name="lucide:message-square-reply" />
                    Tanggapan Admin
                  </h2>
                  {report.adminResponses.map((response, index) => (
                    <div key={index}>
                      <span>Admin WaterWatch</span>
                      <p>{response}</p>
                    </div>
                  ))}
                </section>
              )}
            </div>
          </article>
          <aside className="timeline-card">
            <div className="timeline-head">
              <span>
                <AppIcon name="lucide:history" />
              </span>
              <div>
                <h2>Riwayat Perubahan</h2>
                <p>Riwayat privat laporan kamu</p>
              </div>
            </div>
            <div className="timeline">
              {report.timeline.map((item, index) => (
                <div className="timeline-item" key={`${item.title}-${index}`}>
                  <span className="timeline-dot">
                    {index === report.timeline.length - 1 && <AppIcon name="lucide:check" size={12} />}
                  </span>
                  <div>
                    <small>{item.date}</small>
                    <h3>{item.title}</h3>
                    <p>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
