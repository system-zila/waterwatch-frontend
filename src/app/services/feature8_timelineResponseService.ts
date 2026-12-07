import { apiRequest } from "./apiClient";
import { AdminTicketRecord, Report, TimelineEntry } from "../types/waterwatch";

export const timelineResponseService = {
  async getReportTimeline(reportId: string): Promise<TimelineEntry[]> {
    return apiRequest<TimelineEntry[]>(`/api/reports/${encodeURIComponent(reportId)}/timeline`);
  },

  async addAdminResponse(reportId: string, response_text: string): Promise<Report> {
    return apiRequest<Report>(`/api/admin/reports/${encodeURIComponent(reportId)}/responses`, {
      method: "POST",
      body: JSON.stringify({ response_text }),
    });
  },

  async getTickets(): Promise<AdminTicketRecord[]> {
    return apiRequest<AdminTicketRecord[]>("/api/tickets");
  },

  async createTicket(payload: { subject: string; sender: string; priority?: string }): Promise<AdminTicketRecord> {
    return apiRequest<AdminTicketRecord>("/api/tickets", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async updateTicketStatus(ticketId: string, status: string): Promise<AdminTicketRecord> {
    return apiRequest<AdminTicketRecord>(`/api/tickets/${encodeURIComponent(ticketId)}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
  },
};
