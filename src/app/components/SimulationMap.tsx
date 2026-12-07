import { useState } from "react";
import { Report } from "../types/waterwatch";
import { AppIcon } from "./AppIcon";

export function SimulationMap({ reports, onOpen }: { reports: Report[]; onOpen: (report: Report) => void }) {
  const [selected, setSelected] = useState<Report | null>(null);
  const [zoom, setZoom] = useState(1);
  return (
    <div className="map-card">
      <div className="map-head">
        <div>
          <span className="map-kicker">Peta Wilayah · {Math.round(zoom * 100)}%</span>
          <h3>Jabodetabek</h3>
        </div>
        <div className="zoom-controls">
          <button
            onClick={() => setZoom(Math.min(1.2, zoom + 0.1))}
            disabled={zoom >= 1.2}
            aria-label="Perbesar peta"
          >
            <AppIcon name="lucide:plus" />
          </button>
          <button
            onClick={() => setZoom(Math.max(0.9, zoom - 0.1))}
            disabled={zoom <= 0.9}
            aria-label="Perkecil peta"
          >
            <AppIcon name="lucide:minus" />
          </button>
        </div>
      </div>
      <div className="map-illustration" style={{ backgroundSize: `${30 * zoom}px ${30 * zoom}px` }}>
        <span className="region-label jakarta">Jakarta</span>
        <span className="region-label bekasi">Bekasi</span>
        <span className="region-label depok">Depok</span>
        <span className="region-label bogor">Bogor</span>
        {reports.map((report) => (
          <button
            key={report.id}
            style={report.marker}
            className={`map-marker marker-${(report.handlingStatus || "Belum Ditangani").toLowerCase().replaceAll(" ", "-")}`}
            onClick={() => setSelected(report)}
            aria-label={`Buka ringkasan ${report.title}`}
          >
            <AppIcon name="lucide:map-pin" size={26} />
          </button>
        ))}
        {selected && (
          <div className="map-popup">
            <button onClick={() => setSelected(null)} aria-label="Tutup ringkasan">
              <AppIcon name="lucide:x" size={16} />
            </button>
            <span>{selected.category}</span>
            <strong>{selected.title}</strong>
            <small>{selected.location}</small>
            <button className="map-popup-link" onClick={() => onOpen(selected)}>
              Lihat detail <AppIcon name="lucide:arrow-right" size={14} />
            </button>
          </div>
        )}
      </div>
      <div className="map-legend">
        <span>
          <i className="green" />
          Selesai
        </span>
        <span>
          <i className="blue" />
          Sedang Ditangani
        </span>
        <span>
          <i className="amber" />
          Belum Ditangani
        </span>
      </div>
      <p className="map-note">
        <AppIcon name="lucide:info" size={14} />
        Marker menunjukkan persebaran wilayah umum laporan terverifikasi di Jabodetabek.
      </p>
    </div>
  );
}
