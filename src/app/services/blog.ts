import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Blog {
  private baseUrl = 'https://localhost:44342/api/Blog';

  constructor(private http: HttpClient) {}

  getAllBlogs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getAll`);
  }

  deleteBlog(blogName: string) {
    return this.http.delete(
      `${this.baseUrl}/delete/${blogName}`,
      { responseType: 'text' }
    );
  }
  addBlog(blog: any) {
    return this.http.post(
      `${this.baseUrl}/add`,
      blog   // because backend returns string
    );
  }

  updateBlog(id: number, blog: any) {
    return this.http.put(
      `${this.baseUrl}/update?id=${id}`,
      blog,
      { responseType: 'text' } 
    );
  }
  
  getBlogsByCategory(category: string) {
    return this.http.get<any[]>(`${this.baseUrl}/${category}`);
  }

  getBlogsByDate(startDate: string, endDate: string) {
    return this.http.get<any[]>(
      `https://localhost:44342/api/Blog/${startDate}/${endDate}`
    );
  }
  
  
}
