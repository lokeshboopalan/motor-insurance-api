import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosRequestConfig } from 'axios';

@Injectable()
export class SharedHttpService {
  private readonly logger = new Logger(SharedHttpService.name);

  constructor(private readonly httpService: HttpService) {}

  async post<T>(url: string, payload: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      this.logger.log(`POST → ${url}`);
      const response = await firstValueFrom(
        this.httpService.post<T>(url, payload, config),
      );
      return response.data;
    } catch (error) {
      this.logger.error(`POST ${url} failed: ${error.message}`);
      throw error;
    }
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      this.logger.log(`GET → ${url}`);
      const response = await firstValueFrom(
        this.httpService.get<T>(url, config),
      );
      return response.data;
    } catch (error) {
      this.logger.error(`GET ${url} failed: ${error.message}`);
      throw error;
    }
  }
}
