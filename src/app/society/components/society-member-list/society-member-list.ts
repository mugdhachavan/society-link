import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MemberApprovalRequest, SocietyUser } from '../../society.models';

@Component({
  selector: 'app-society-member-list',
  imports: [DatePipe, MatCardModule, MatIconModule, MatButtonModule, MatTableModule, MatTooltipModule],
  templateUrl: './society-member-list.html',
  styleUrl: './society-member-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SocietyMemberListComponent {
  @Input() isAdmin = false;
  @Input() members: SocietyUser[] = [];
  @Input() approvalRequests: MemberApprovalRequest[] = [];

  @Output() approve = new EventEmitter<MemberApprovalRequest>();
  @Output() removeMember = new EventEmitter<SocietyUser>();

  readonly memberColumns = ['name', 'flat', 'role', 'verified', 'actions'] as const;
  readonly reqColumns = ['residentName', 'flat', 'createdAt', 'actions'] as const;

  onApprove(r: MemberApprovalRequest): void {
    this.approve.emit(r);
  }

  onRemove(m: SocietyUser): void {
    this.removeMember.emit(m);
  }
}

