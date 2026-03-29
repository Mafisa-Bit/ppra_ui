import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class ObjectivesService {
    private readonly url = `${API_BASE_URL}/objectives`;
    constructor(private http: HttpClient) {
      this.loadObjectives().subscribe();
    }


    objectiveList: any = [];

    loadObjectives(): Observable<any[]> {
      return this.http.get<any>(this.url).pipe(
        map((response: any) => response.items.map((item: any) => this.mapObjective(item))),
        tap((items: any[]) => this.objectiveList = items)
      );
    }

    fetchObjective(id: number): Observable<any> {
      return this.http.get<any>(`${this.url}/${id}`).pipe(
        map((item: any) => this.mapObjective(item)),
        tap((item: any) => this.upsert(item))
      );
    }

    saveObjective(payload: any, id?: number): Observable<any> {
      const body = {
        strategic_plan_id: payload.strategicPlan,
        strategic_goal_id: Array.isArray(payload.goal) ? payload.goal[0] : payload.goal,
        objective_heading: payload.objectiveHeading,
        objective_description: payload.objectiveDescription,
        goal_owner: Array.isArray(payload.goalOwner) ? (payload.goalOwner[0] || '') : payload.goalOwner,
        status: payload.status || 'Draft',
        locked: !!payload.locked
      };
      const request = id
        ? this.http.patch<any>(`${this.url}/${id}`, body)
        : this.http.post<any>(this.url, body);
      return request.pipe(
        map((item: any) => this.mapObjective(item)),
        tap((item: any) => this.upsert(item))
      );
    }

    toggleLock(item: any): Observable<any> {
      return this.saveObjective({ ...item, locked: !item.locked }, item.id);
    }

    getObjectiveDataById(id: number) {
      let objectiveData = this.objectiveList.find((a: any) => a.id.toString() === id.toString());
      if(!objectiveData){
        // Handle case when objective is not found
        return null
      }
      return objectiveData;
    }

    private mapObjective(item: any) {
      return {
        id: item.id,
        objectiveId: item.reference_number,
        strategicPlan: item.strategic_plan_id,
        goal: item.strategic_goal_id ? [item.strategic_goal_id] : [],
        objectiveHeading: item.objective_heading,
        objectiveDescription: item.objective_description,
        goalOwner: item.goal_owner ? [item.goal_owner] : [],
        status: item.status,
        locked: item.locked,
        dateCreated: item.created_at,
        updatedAt: item.updated_at
      };
    }

    private upsert(item: any) {
      const index = this.objectiveList.findIndex((existing: any) => existing.id === item.id);
      if (index === -1) {
        this.objectiveList = [...this.objectiveList, item];
        return;
      }
      this.objectiveList[index] = item;
      this.objectiveList = [...this.objectiveList];
    }

}
