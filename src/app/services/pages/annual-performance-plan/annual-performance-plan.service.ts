import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class annualPerformancePlanService {
    private readonly url = `${API_BASE_URL}/annual-performance-plans`;
    constructor(private http: HttpClient) {
      this.loadAnnualPerformancePlans().subscribe();
    }


    annualPerformancePlanList: any = [];

    loadAnnualPerformancePlans(): Observable<any[]> {
      return this.http.get<any>(this.url).pipe(
        map((response: any) => response.items.map((item: any) => this.mapPlan(item))),
        tap((items: any[]) => this.annualPerformancePlanList = items)
      );
    }

    fetchAnnualPerformancePlan(id: number): Observable<any> {
      return this.http.get<any>(`${this.url}/${id}`).pipe(
        map((item: any) => this.mapPlan(item)),
        tap((item: any) => this.upsert(item))
      );
    }

    saveAnnualPerformancePlan(payload: any, id?: number): Observable<any> {
      const body = {
        strategic_plan_id: payload.strategicPlanId,
        status: payload.status || 'Draft',
        locked: !!payload.locked,
        items: (payload.strategicOutcomeList || []).map((item: any) => ({
          id: item.id,
          reference_number: item.referenceNumber,
          programme_id: Array.isArray(item.programme) ? item.programme[0] : item.programme,
          linked_objective_id: Array.isArray(item.linkedStrategicObjective) ? item.linkedStrategicObjective[0] : item.linkedStrategicObjective,
          owner: Array.isArray(item.owner) ? (item.owner[0] || '') : item.owner,
          outcome_title: item.outcomeTitle,
          outcome_indicator: item.outcomeIndicator,
          risk_appetite: item.riskAppetite,
          quarter1: {
            target: item.quarter1Target,
            status: item.quarter1Status,
            reason_for_deviations: item.quarter1ReasonForDeviations
          },
          quarter2: {
            target: item.quarter2Target,
            status: item.quarter2Status,
            reason_for_deviations: item.quarter2ReasonForDeviations
          },
          quarter3: {
            target: item.quarter3Target,
            status: item.quarter3Status,
            reason_for_deviations: item.quarter3ReasonForDeviations
          },
          quarter4: {
            target: item.quarter4Target,
            status: item.quarter4Status,
            reason_for_deviations: item.quarter4ReasonForDeviations
          }
        }))
      };
      const request = id
        ? this.http.patch<any>(`${this.url}/${id}`, body)
        : this.http.post<any>(this.url, body);
      return request.pipe(
        map((item: any) => this.mapPlan(item)),
        tap((item: any) => this.upsert(item))
      );
    }

    toggleLock(item: any): Observable<any> {
      return this.saveAnnualPerformancePlan({ ...item, locked: !item.locked }, item.id);
    }

    getAnnualPerformancePlanDataById(id: number) {
      let annualPerformancePlanData = this.annualPerformancePlanList.find((annualPerformancePlan: any) => annualPerformancePlan.id === id);
      if(!annualPerformancePlanData){
        // Handle case when annual performance plan is not found
        return {
          financialYear: 0,
          id: 0,
          strategicPlan: 0,
          strategicOutcomeList: [],
          dateCreated: ''
        }
      }
      return annualPerformancePlanData;
    }

    private mapPlan(item: any) {
      return {
        id: item.id,
        planId: item.reference_number,
        strategicPlanId: item.strategic_plan_id,
        strategicOutcomeList: (item.items || []).map((entry: any) => ({
          id: entry.id,
          referenceNumber: entry.reference_number,
          programme: entry.programme_id ? [entry.programme_id] : [],
          linkedStrategicObjective: entry.linked_objective_id ? [entry.linked_objective_id] : [],
          owner: entry.owner ? [entry.owner] : [],
          outcomeTitle: entry.outcome_title,
          outcomeIndicator: entry.outcome_indicator,
          riskAppetite: entry.risk_appetite,
          quarter1Target: entry.quarter1?.target || '',
          quarter1Status: entry.quarter1?.status || '',
          quarter1ReasonForDeviations: entry.quarter1?.reason_for_deviations || '',
          quarter2Target: entry.quarter2?.target || '',
          quarter2Status: entry.quarter2?.status || '',
          quarter2ReasonForDeviations: entry.quarter2?.reason_for_deviations || '',
          quarter3Target: entry.quarter3?.target || '',
          quarter3Status: entry.quarter3?.status || '',
          quarter3ReasonForDeviations: entry.quarter3?.reason_for_deviations || '',
          quarter4Target: entry.quarter4?.target || '',
          quarter4Status: entry.quarter4?.status || '',
          quarter4ReasonForDeviations: entry.quarter4?.reason_for_deviations || ''
        })),
        locked: item.locked,
        status: item.status,
        dateCreated: item.created_at,
        updatedAt: item.updated_at
      };
    }

    private upsert(item: any) {
      const index = this.annualPerformancePlanList.findIndex((existing: any) => existing.id === item.id);
      if (index === -1) {
        this.annualPerformancePlanList = [...this.annualPerformancePlanList, item];
        return;
      }
      this.annualPerformancePlanList[index] = item;
      this.annualPerformancePlanList = [...this.annualPerformancePlanList];
    }
}
