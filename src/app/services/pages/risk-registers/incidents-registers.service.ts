import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class IncidentsService {
  private readonly url = `${API_BASE_URL}/incidents`;
  constructor(private http: HttpClient) {
    this.loadIncidents().subscribe();
  }


  // Incidents data
  incidentData: any = {
    "date": "",
    "severity": "",
    "classification": "",
    "riskId": "",
    "containmentAction": "",
    "status": "Draft",
    "dateCreated": ""
  };

  // List of all the incidents
  incidentList: any = [];

  loadIncidents(): Observable<any[]> {
    return this.http.get<any>(this.url).pipe(
      map((response: any) => response.items.map((item: any) => this.mapIncident(item))),
      tap((items: any[]) => this.incidentList = items)
    );
  }

  fetchIncident(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`).pipe(
      map((item: any) => this.mapIncident(item)),
      tap((item: any) => this.upsert(item))
    );
  }

  saveIncident(payload: any, id?: number): Observable<any> {
    const body = {
      occurred_on: payload.date,
      severity: payload.severity,
      classification: payload.classification,
      risk_register_id: payload.riskId || null,
      containment_action: payload.containmentAction,
      status: payload.status || 'Draft',
      locked: !!payload.locked
    };
    const request = id
      ? this.http.patch<any>(`${this.url}/${id}`, body)
      : this.http.post<any>(this.url, body);
    return request.pipe(
      map((item: any) => this.mapIncident(item)),
      tap((item: any) => this.upsert(item))
    );
  }

  toggleLock(item: any): Observable<any> {
    return this.saveIncident({ ...item, locked: !item.locked }, item.id);
  }


  // Clear Data
  clearData() {
    this.incidentData = {
        "date": "",
        "severity": "",
        "classification": "",
        "riskId": "",
        "containmentAction": "",
        "status": "Draft",
        "dateCreated": ""
    }

  }

  private mapIncident(item: any) {
    return {
      id: item.id,
      date: item.occurred_on,
      severity: item.severity,
      classification: item.classification,
      riskId: item.risk_register_id || '',
      containmentAction: item.containment_action,
      status: item.status,
      locked: item.locked,
      dateCreated: item.created_at
    };
  }

  private upsert(item: any) {
    const index = this.incidentList.findIndex((existing: any) => existing.id === item.id);
    if (index === -1) {
      this.incidentList = [...this.incidentList, item];
      return;
    }
    this.incidentList[index] = item;
    this.incidentList = [...this.incidentList];
  }

}
