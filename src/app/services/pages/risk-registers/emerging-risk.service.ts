import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class EmergingRiskService {
  private readonly url = `${API_BASE_URL}/emerging-risks`;
  constructor(private http: HttpClient) {
    this.loadEmergingRisks().subscribe();
  }


  // Emerging risks data
  emergingRiskData: any = {
    "description": "",
    "signalSource": "",
    "severity": "",
    "status": "Draft",
    "dateCreated": ""
  };

  // List of all the emerging risks
  emergingRiskList: any = [];

  loadEmergingRisks(): Observable<any[]> {
    return this.http.get<any>(this.url).pipe(
      map((response: any) => response.items.map((item: any) => this.mapEmergingRisk(item))),
      tap((items: any[]) => this.emergingRiskList = items)
    );
  }

  fetchEmergingRisk(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`).pipe(
      map((item: any) => this.mapEmergingRisk(item)),
      tap((item: any) => this.upsert(item))
    );
  }

  saveEmergingRisk(payload: any, id?: number): Observable<any> {
    const body = {
      description: payload.description,
      signal_source: payload.signalSource,
      severity: payload.severity,
      status: payload.status || 'Draft',
      locked: !!payload.locked
    };
    const request = id
      ? this.http.patch<any>(`${this.url}/${id}`, body)
      : this.http.post<any>(this.url, body);
    return request.pipe(
      map((item: any) => this.mapEmergingRisk(item)),
      tap((item: any) => this.upsert(item))
    );
  }

  toggleLock(item: any): Observable<any> {
    return this.saveEmergingRisk({ ...item, locked: !item.locked }, item.id);
  }


  // Clear Data
  clearData() {
    this.emergingRiskData = {
      "description": "",
      "signalSource": "",
      "severity": "",
      "status": "Draft",
      "dateCreated": ""
    }

  }

  private mapEmergingRisk(item: any) {
    return {
      id: item.id,
      description: item.description,
      signalSource: item.signal_source,
      severity: item.severity,
      status: item.status,
      locked: item.locked,
      dateCreated: item.created_at
    };
  }

  private upsert(item: any) {
    const index = this.emergingRiskList.findIndex((existing: any) => existing.id === item.id);
    if (index === -1) {
      this.emergingRiskList = [...this.emergingRiskList, item];
      return;
    }
    this.emergingRiskList[index] = item;
    this.emergingRiskList = [...this.emergingRiskList];
  }

}
