import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../model/posts';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  private readonly BASE_URL: string = environment.BASE_URL;
  private readonly POST_URL: string = `${this.BASE_URL}/posts.json`;

  constructor(
    private _http: HttpClient
  ) { }

  // GET ALL
  fetchposts(): Observable<Ipost[]> {
    return this._http.get<any>(this.POST_URL)
      .pipe(
        map((obj: any) => {
          let postsArr: Array<Ipost> = [];

          for (const key in obj) {
            postsArr.push({
              ...obj[key],
              id: key
            });
          }

          return postsArr;
        })
      );
  }



  // CREATE POSTS

  createposts(post:Ipost):Observable<{name:string}>{
    return this._http.post<any>(this.POST_URL, post)
  }

  // UPDATE POSTS

  updatepost(updatedpost:Ipost):Observable<Ipost>{
    const UPDATE_URL=`${this.BASE_URL}/posts/${updatedpost.id}.json`;
    const { id, ...postData } = updatedpost;
    return this._http.patch<Ipost>(UPDATE_URL,postData)
  }

  // DELETE POSTS
  deletepost(id: string): Observable<any> {
    return this._http.delete(`${this.BASE_URL}/posts/${id}.json`);
  }

}
