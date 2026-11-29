import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../model/posts';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  [x: string]: any;

  // private readonly BASE_URL: string = environment.BASE_URL.replace(/\/+$/, '');
  private readonly BASE_URL =
  'https://backend-crud-beryl.vercel.app/api';
  

  private readonly POST_URL =
  `${this.BASE_URL}/todos`;
  _postservice: any;
  postsArr: Ipost[] = [];

  constructor(
    private _http: HttpClient
  ) { }

  // GET ALL
  
// GET ALL POSTS
fetchposts(): Observable<any> {
  return this._http.get<any>(this.POST_URL)
    
}




  // CREATE POSTS

  createposts(post:Ipost):Observable<any>{
    return this._http.post<any>(this.POST_URL, post)
  }

  // UPDATE POSTS

  updatepost(updatedpost:Ipost):Observable<any>{
    const UPDATE_URL=`${this.BASE_URL}/todos/${updatedpost._id}`;
   
    return this._http.put<any>(UPDATE_URL,updatedpost)
  }

  // DELETE POSTS
  deletepost(id: string): Observable<any> {
    return this._http.delete(`${this.BASE_URL}/todos/${id}`);
  }

}
