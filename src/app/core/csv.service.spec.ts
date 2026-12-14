import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CsvOperationsService } from './csv.service';

describe('CSV parsing', () => {
  let csv: CsvOperationsService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    csv = TestBed.inject(CsvOperationsService);
  });

  it('extracts comma-separated records including a blank state', () => {
    const data = 'name,state\r\nAna,CA\r\nKai,';
    expect(csv.getCsvDataByColumnName(data, 'state')).toEqual(['CA', '']);
    expect(csv.getTotalRecords(data)).toBe(2);
  });

  it('reads semicolon-delimited files', () => {
    expect(csv.getCsvDataByColumnName('name;age\nAna;28', 'age')).toEqual(['28']);
  });

  it('reports an absent column', () => {
    expect(csv.getCsvDataByColumnName('name,age\nAna,28', 'date')).toEqual([null]);
  });

  it('rejects a file with no delimiter', async () => {
    expect(await csv.validateCsvFormat(new File(['name\nAna'], 'test.csv'))).toBeFalse();
  });
});
