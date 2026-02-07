import { Injectable } from '@nestjs/common';
import { CreateOnboardingDto } from './dto/create-onboarding.dto';

export type OnboardingStatus = 'REQUESTED';

export interface OnboardingRecord {
  id: number;
  nombre: string;
  documento: string;
  email: string;
  montoInicial: number;
  status: OnboardingStatus;
}

@Injectable()
export class OnboardingService {
  private readonly registros: OnboardingRecord[] = [];
  private contador = 1;

  crear(dto: CreateOnboardingDto) {
    const record: OnboardingRecord = {
      id: this.contador++,
      ...dto,
      status: 'REQUESTED',
    };

    this.registros.push(record);

    return {
      onboardingId: record.id,
      status: record.status,
    };
  }
}
