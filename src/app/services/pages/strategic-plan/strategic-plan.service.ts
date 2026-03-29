import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class StrategicPlanService {
    private readonly url = `${API_BASE_URL}/strategic-plans`;
    constructor(private http: HttpClient) {
      this.loadStrategicPlans().subscribe();
    }


    strategicPlanList: any = [];

    loadStrategicPlans(): Observable<any[]> {
      return this.http.get<any>(this.url).pipe(
        map((response: any) => response.items.map((item: any) => this.mapStrategicPlan(item))),
        tap((items: any[]) => this.strategicPlanList = items)
      );
    }

    fetchStrategicPlan(id: number): Observable<any> {
      return this.http.get<any>(`${this.url}/${id}`).pipe(
        map((item: any) => this.mapStrategicPlan(item)),
        tap((item: any) => this.upsert(item))
      );
    }

    saveStrategicPlan(payload: any, id?: number): Observable<any> {
      const body = this.toApiPayload(payload);
      const request = id
        ? this.http.patch<any>(`${this.url}/${id}`, body)
        : this.http.post<any>(this.url, body);
      return request.pipe(
        map((item: any) => this.mapStrategicPlan(item)),
        tap((item: any) => this.upsert(item))
      );
    }

    toggleLock(item: any): Observable<any> {
      return this.saveStrategicPlan({ ...item, locked: !item.locked }, item.id);
    }

    getStrategicPlanDataById(id: number) {
      let strategicPlanData = this.strategicPlanList.find((strategicPlan: any) => strategicPlan.id === id);
      if(!strategicPlanData){
        // Handle case when strategic plan is not found
        return {
          financialYearStart: '',
          financialYearEnd: '',
          id: 0,
          strategicPlanId: '',
          strategicOutcomeList: [],
          dateCreated: ''
        }
      }
      return strategicPlanData;
    }

    private mapStrategicPlan(item: any) {
      return {
        id: item.id,
        strategicPlanId: item.reference_number,
        financialYearStart: item.financial_year_start,
        financialYearEnd: item.financial_year_end,
        strategicOutcomeList: (item.goals || []).map((goal: any) => ({
          id: goal.id,
          uniqueId: goal.unique_id,
          strategicGoal: goal.strategic_goal,
          goalStatement: goal.goal_statement,
          goalOwner: goal.goal_owner ? [goal.goal_owner] : [],
          priority: goal.priority ? [goal.priority] : []
        })),
        locked: item.locked,
        status: item.status,
        dateCreated: item.created_at,
        updatedAt: item.updated_at
      };
    }

    private toApiPayload(payload: any) {
      return {
        financial_year_start: payload.financialYearStart,
        financial_year_end: payload.financialYearEnd,
        status: payload.status || 'Draft',
        locked: !!payload.locked,
        goals: (payload.strategicOutcomeList || []).map((goal: any) => ({
          id: goal.id,
          unique_id: goal.uniqueId,
          strategic_goal: goal.strategicGoal,
          goal_statement: goal.goalStatement,
          goal_owner: Array.isArray(goal.goalOwner) ? (goal.goalOwner[0] || '') : goal.goalOwner,
          priority: Array.isArray(goal.priority) ? (goal.priority[0] || '') : goal.priority
        }))
      };
    }

    private upsert(item: any) {
      const index = this.strategicPlanList.findIndex((existing: any) => existing.id === item.id);
      if (index === -1) {
        this.strategicPlanList = [...this.strategicPlanList, item];
        return;
      }
      this.strategicPlanList[index] = item;
      this.strategicPlanList = [...this.strategicPlanList];
    }

}
