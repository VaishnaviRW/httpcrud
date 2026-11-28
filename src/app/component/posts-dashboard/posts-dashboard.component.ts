import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Ipost } from 'src/app/model/posts';
import { PostsService } from 'src/app/service/posts.service';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-posts-dashboard',
  templateUrl: './posts-dashboard.component.html',
  styleUrls: ['./posts-dashboard.component.scss']
})
export class PostsDashboardComponent implements OnInit {
  
  postsArr: Ipost[] = [];

  constructor(
    private _postservice: PostsService,
    private _matdialog: MatDialog,
    private _snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {

   
    this.getposts();
  }

  getposts() {
    this._postservice.fetchposts()
      .subscribe({
        next: res => {
          this.postsArr = res;
          console.log(res);
        },
        error: err => {
          console.log(err);
          this.showSnackbar('Could not load posts. Please try again.', 'Close');
        }
      });
  }

  onPostAdd() {

   
    let matConfig = new MatDialogConfig();
    matConfig.width = '400px';
    matConfig.disableClose = true;
    matConfig.autoFocus = true;
    
    let matRef = this._matdialog.open(PostFormComponent, matConfig);

  
    matRef.afterClosed()
      .subscribe(post => {
        if (post) {
          this.postsArr.unshift(post);
          this.showSnackbar('Post added successfully...!!!.');
        }
      });
  }

  onPostUpdated(updatedPost: Ipost) {
    const index = this.postsArr.findIndex(post => post.id === updatedPost.id);
    if (index !== -1) {
      this.postsArr[index] = updatedPost;
      this.showSnackbar('Post updated successfully...!~!.');
    }
  }

  onPostRemove(id: string) {
    this._postservice.deletepost(id)
    .subscribe({
      next: () => {
        this.postsArr = this.postsArr
        .filter(post => post.id !== id);
        this.showSnackbar(' this Post is removed successfully..!!!.');
      },
      error: err => {
        console.log(err)
      
      }
  })
}

  private showSnackbar(message: string, action = 'cancel'): void {
    this._snackBar.open(message, action, { duration: 3000 ,
      verticalPosition:'top',
      horizontalPosition:"left"
    });
  }
}
