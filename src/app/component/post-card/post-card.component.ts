import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { filter } from 'rxjs';
import { Ipost } from 'src/app/model/posts';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  @Input() postObj!: Ipost;
  @Output() postUpdated = new EventEmitter<Ipost>();
  @Output() postRemoved = new EventEmitter<string>();

  constructor(
    private _matdialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEdit() {
    let matConfig = new MatDialogConfig();

    matConfig.data = this.postObj;
    matConfig.width = "400px";

    this._matdialog.open(PostFormComponent, matConfig)

    .afterClosed()
    
    .subscribe((post: Ipost | undefined) => {
      if (post) this.postUpdated.emit(post);
    });
  }

  onRemove() {
    if (!this.postObj._id) return;

    this._matdialog.open(GetConfirmationComponent, {
      width: '350px',
      data:
      { message: `Are you sure you want to remove "${this.postObj.title}"?` }
    }).afterClosed().pipe(
      filter((confirmed: boolean | undefined) => confirmed === true)
    ).subscribe(() => this.postRemoved.emit(this.postObj._id!));
  }
}
