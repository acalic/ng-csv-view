import { CommonModule, DecimalPipe } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule, provideRouter } from '@angular/router';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { of } from 'rxjs';
import { AuthService } from '@app/core/auth/auth.service';
import { UserService } from '@app/core/user/user.service';
import { UploadService } from '@app/core/upload/upload.service';
import { TableComponent, TableSortableHeaderComponent } from '@app/shared/table/table.component';

export function componentTest() {
  return {
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, NgbModule, BaseChartDirective],
    declarations: [TableComponent, TableSortableHeaderComponent],
    providers: [
      provideRouter([]), provideHttpClient(), provideHttpClientTesting(),
      provideCharts(withDefaultRegisterables()), NgbActiveModal, DecimalPipe,
      { provide: AuthService, useValue: {} },
      { provide: UserService, useValue: {} },
      { provide: UploadService, useValue: {
        fileUploadsNum$: of(0), getFileUploads: () => of([]),
        getFileDownloadUrlByName: () => of('/fixtures/report.csv')
      }},
      { provide: ActivatedRoute, useValue: {
        snapshot: { params: {name: 'report.csv'}, firstChild: {data: {title: 'Report'}} },
        data: of({ data: {name: 'Reviewer'} })
      }}
    ]
  };
}
