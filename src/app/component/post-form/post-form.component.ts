import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { log } from 'console';
import { Ipost } from 'src/app/model/posts';
import { PostsService } from 'src/app/service/posts.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  // Declare FormGroup to manage the post form
  postForm!: FormGroup;

  // This property is used to check edit mode
  isIneditmode: boolean = false;
  editPost!:Ipost

  constructor(
    private _postservice: PostsService,


    // MatDialogRef is used to close the currently opened dialog
    private _matDilgRef: MatDialogRef<PostFormComponent>,
    @Inject(MAT_DIALOG_DATA) data:Ipost
  )


   {
      this.createForm();
    if(data){
      this.editPost=data
      this.isIneditmode=true;
      this.postForm.patchValue(data)
    }
    }

  ngOnInit(): void {

   
  
  }

  createForm() {

    // Create reactive form and define form controls
    this.postForm = new FormGroup({

      // Title field with required validation
      title: new FormControl(null, [Validators.required]),

      // Content field with required validation
      content: new FormControl(null, [Validators.required]),

      // UserId field with required validation
      userId: new FormControl(null, [Validators.required])
    });
  }

  onpostAdd() {

    // Check whether the form is invalid
    if (this.postForm.invalid) {

      // Mark all controls as touched to show validation errors
      this.postForm.markAllAsTouched();

    } else {

      // Convert form values into Ipost object
      let post: Ipost = this.postForm.value;

      // Call createposts() method to send post data to API
      this._postservice.createposts(post)
        .subscribe({
          next: res => {

            // Log API response
            console.log(res);

            // Close dialog after successful API response
            this._matDilgRef.close(res.data);
          },
          error: err => {
            

            // Log API error
            console.log(err);
          }
        });
    }
  }
  onUpdate(){
    if(this.postForm.invalid){
      this.postForm.markAllAsTouched()
    }else{
      console.log(this.editPost)
      let updatedpost:Ipost={...this.postForm.value,_id:this.editPost._id}
      this._postservice.updatepost(updatedpost)
      .subscribe({
        next:res=>{
          console.log(res);
          this._matDilgRef.close(res.data)
        },
        error:err=>{
          console.log(err)
        }
      })
    }

  }
}
