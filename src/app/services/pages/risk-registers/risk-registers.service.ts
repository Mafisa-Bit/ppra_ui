import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../../api/api.config';
import { RiskRegisterTypesService } from '../../store-service/risk-register-types/risk-register-types.service';
import { RiskControlTypesService } from '../../store-service/risk-control-types/risk-control-types.service';
import { RiskControlFrequencesService } from '../../store-service/risk-control-frequences/risk-control-frequences.service';
import { BusinessUnitsService } from '../../store-service/business-units/business-units.service';

@Injectable({
  providedIn: 'root'
})
export class riskRegistersService {
  private readonly url = `${API_BASE_URL}/risk-registers`;
  constructor(
    private http: HttpClient,
    private riskRegisterTypesService: RiskRegisterTypesService,
    private riskControlTypesService: RiskControlTypesService,
    private riskControlFrequencesService: RiskControlFrequencesService,
    private businessUnitsService: BusinessUnitsService
  ) {
    this.loadRiskRegisters().subscribe();
  }


  // Risk registers data
  riskRegisterData: any = {
    "definitionDetails": {
          "linkedStrategicPlan": "",
          "linkedStrategicObjective": "",
          "businessUnit": "",
          "riskRegisterType": "",
          "riskTitle": "",
          "riskCategory": "",
          "owner": "",
          "riskStatement": "",
          "rootCauses": "",
          "consequences": "",
        "keyRiskIndicators": ""
    },
    "assessmentDetails": {
        "likelihood": "",
        "impact": ""
    },
    "controlDetails": {
        "overallControlEffectiveness": "",
        "controlList": []
    },
    "actionPlanDetails": {
        "actionPlanList": []
    },
    "status": "Draft",
    "locked": false,
    "dateCreated": ""
  };

  // List of all the risk registers
  riskRegisterList: any = [];

  loadRiskRegisters(): Observable<any[]> {
    return this.http.get<any>(this.url).pipe(
      map((response: any) => response.items.map((item: any) => this.mapRiskRegister(item))),
      tap((items: any[]) => this.riskRegisterList = items)
    );
  }

  fetchRiskRegister(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`).pipe(
      map((item: any) => this.mapRiskRegister(item)),
      tap((item: any) => {
        this.riskRegisterData = item;
        this.upsert(item);
      })
    );
  }

  saveRiskRegister(payload: any, id?: number): Observable<any> {
    const body = {
      definition_details: {
        linked_strategic_plan: payload.definitionDetails?.linkedStrategicPlan || null,
        linked_strategic_objective: payload.definitionDetails?.linkedStrategicObjective || null,
        business_unit: payload.definitionDetails?.businessUnit || null,
        risk_register_type: this.normalizeLookupId(
          payload.definitionDetails?.riskRegisterType,
          this.riskRegisterTypesService.riskRegisterTypeList,
          'description'
        ),
        risk_title: payload.definitionDetails?.riskTitle || '',
        risk_category: payload.definitionDetails?.riskCategory || null,
        owner: payload.definitionDetails?.owner || '',
        risk_statement: payload.definitionDetails?.riskStatement || '',
        root_causes: payload.definitionDetails?.rootCauses || '',
        consequences: payload.definitionDetails?.consequences || '',
        key_risk_indicators: payload.definitionDetails?.keyRiskIndicators || ''
      },
      assessment_details: {
        likelihood: payload.assessmentDetails?.likelihood || '',
        impact: payload.assessmentDetails?.impact || ''
      },
      controls: payload.controlDetails?.controlList?.map((item: any) => ({
        control: item.control,
        type: this.normalizeLookupLabel(item.type, this.riskControlTypesService.riskControlTypeList, 'description'),
        frequency: this.normalizeLookupLabel(item.frequency, this.riskControlFrequencesService.frequencyList, 'description'),
        owner: this.normalizeOwner(item.owner),
        effectiveness: this.normalizePercent(item.effectiveness),
        residual_risk: this.normalizePercent(item.residualRisk || item.residual_risk)
      })) || [],
      action_plans: payload.actionPlanDetails?.actionPlanList?.map((item: any) => ({
        milestone: item.milestone,
        start_date: item.startDate || null,
        due_date: item.dueDate || null,
        completion_rate: this.normalizePercent(item.completionRate),
        raci_list: (item.raciList || []).map((raci: any) => ({
          ...raci,
          owner: this.normalizeOwner(raci.owner)
        })),
        attachment_file_id: item.fileId || null
      })) || [],
      status: payload.status || 'Draft',
      locked: !!payload.locked
    };
    const request = id
      ? this.http.patch<any>(`${this.url}/${id}`, body)
      : this.http.post<any>(this.url, body);
    return request.pipe(
      map((item: any) => this.mapRiskRegister(item)),
      tap((item: any) => {
        this.riskRegisterData = item;
        this.upsert(item);
      })
    );
  }

  toggleLock(item: any): Observable<any> {
    return this.saveRiskRegister({ ...item, locked: !item.locked }, item.id);
  }


  // Clear Data
  clearData() {
    this.riskRegisterData = {
         "definitionDetails": {
            "linkedStrategicPlan": "",
            "linkedStrategicObjective": "",
            "businessUnit": "",
            "riskRegisterType": "",
            "riskTitle": "",
            "riskCategory": "",
            "owner": "",
            "riskStatement": "",
            "rootCauses": "",
            "consequences": "",
            "keyRiskIndicators": ""
        },
        "assessmentDetails": {
            "likelihood": "",
            "impact": ""
        },
        "controlDetails": {
            "overallControlEffectiveness": "",
            "controlList": []
        },
        "actionPlanDetails": {
            "actionPlanList": []
        },
        "status": "Draft",
        "locked": false,
        "dateCreated": ""
    }

  }

  private mapRiskRegister(item: any) {
    return {
      id: item.id,
      riskId: item.reference_number,
      definitionDetails: {
        linkedStrategicPlan: item.definition_details?.linked_strategic_plan || '',
        linkedStrategicObjective: item.definition_details?.linked_strategic_objective || '',
        businessUnit: item.definition_details?.business_unit || '',
        riskRegisterType: item.definition_details?.risk_register_type || '',
        riskTitle: item.definition_details?.risk_title || '',
        riskCategory: item.definition_details?.risk_category || '',
        owner: item.definition_details?.owner || '',
        riskStatement: item.definition_details?.risk_statement || '',
        rootCauses: item.definition_details?.root_causes || '',
        consequences: item.definition_details?.consequences || '',
        keyRiskIndicators: item.definition_details?.key_risk_indicators || ''
      },
      assessmentDetails: {
        likelihood: item.assessment_details?.likelihood || '',
        impact: item.assessment_details?.impact || ''
      },
      controlDetails: {
        overallControlEffectiveness: '',
        controlList: (item.controls || []).map((control: any) => ({
          id: control.id,
          control: control.control,
          type: control.type,
          frequency: control.frequency,
          owner: control.owner,
          effectiveness: control.effectiveness,
          residualRisk: control.residual_risk
        }))
      },
      actionPlanDetails: {
        actionPlanList: (item.action_plans || []).map((plan: any) => ({
          id: plan.id,
          milestone: plan.milestone,
          startDate: plan.start_date,
          dueDate: plan.due_date,
          completionRate: plan.completion_rate,
          raciList: plan.raci_list || [],
          fileId: plan.attachment_file_id,
          file: null
        }))
      },
      status: item.status,
      locked: item.locked,
      dateCreated: item.created_at,
      updatedAt: item.updated_at
    };
  }

  private upsert(item: any) {
    const index = this.riskRegisterList.findIndex((existing: any) => existing.id === item.id);
    if (index === -1) {
      this.riskRegisterList = [...this.riskRegisterList, item];
      return;
    }
    this.riskRegisterList[index] = item;
    this.riskRegisterList = [...this.riskRegisterList];
  }

  private normalizeLookupId(value: any, list: any[], labelField: string): number | null {
    if (value === '' || value === null || value === undefined) {
      return null;
    }
    if (typeof value === 'number') {
      return value;
    }
    const matched = list.find((item: any) => item[labelField] === value);
    return matched?.id ?? null;
  }

  private normalizeLookupLabel(value: any, list: any[], labelField: string): string {
    if (value === '' || value === null || value === undefined) {
      return '';
    }
    if (typeof value === 'string') {
      return value;
    }
    const matched = list.find((item: any) => item.id === value);
    return matched?.[labelField] ?? String(value);
  }

  private normalizeOwner(value: any): string {
    if (Array.isArray(value)) {
      return value.filter((item: any) => !!item).join(', ');
    }
    if (typeof value === 'number') {
      const unit = this.businessUnitsService.getBusinessUnitDataById(value);
      return unit?.businessUnit || '';
    }
    return value || '';
  }

  private normalizePercent(value: any): string {
    if (value === '' || value === null || value === undefined) {
      return '';
    }
    if (typeof value === 'number') {
      return `${value}%`;
    }
    const stringValue = String(value);
    return stringValue.includes('%') ? stringValue : `${stringValue}%`;
  }

}
