import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  inject
} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

type JoinMode = 'invite' | 'search' | 'skip';

type SocietyFormValue = {
  mode: JoinMode;
  societyName: string;
  inviteCode: string;
  flatNumber: string;
};

@Component({
  selector: 'app-join-society-option-page',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './join-society-option-page.html',
  styleUrl: './join-society-option-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class JoinSocietyOptionPageComponent {
  private readonly fb = inject(FormBuilder);

  @Input() embedded = false;
  @Input() form?: FormGroup;

  readonly internalForm = this.fb.nonNullable.group<SocietyFormValue>({
    mode: 'skip',
    societyName: '',
    inviteCode: '',
    flatNumber: ''
  });

  get activeForm(): FormGroup {
    return this.form ?? this.internalForm;
  }

  get mode(): JoinMode {
    return (this.activeForm.get('mode')?.value as JoinMode) ?? 'skip';
  }

  syncValidators(): void {
    const societyName = this.activeForm.get('societyName');
    const inviteCode = this.activeForm.get('inviteCode');

    societyName?.clearValidators();
    inviteCode?.clearValidators();

    if (this.mode === 'invite') {
      inviteCode?.addValidators([Validators.required, Validators.minLength(4)]);
    }
    if (this.mode === 'search') {
      societyName?.addValidators([Validators.required]);
    }

    societyName?.updateValueAndValidity({ emitEvent: false });
    inviteCode?.updateValueAndValidity({ emitEvent: false });
  }

  private unsubscribe?: () => void;

  private wire(): void {
    this.unsubscribe?.();
    const sub = this.activeForm.get('mode')?.valueChanges.subscribe(() => this.syncValidators());
    this.unsubscribe = () => sub?.unsubscribe();
    this.syncValidators();
  }

  ngOnInit(): void {
    this.wire();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['form'] && !changes['form'].firstChange) {
      this.wire();
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe?.();
  }
}
