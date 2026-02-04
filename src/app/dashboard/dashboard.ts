import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Blog } from '../services/blog';
import { Router } from '@angular/router';
import { AddBlog } from '../add-blog/add-blog';
import { UpdateBlog } from '../update-blog/update-blog';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AddBlog, UpdateBlog, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  blogs: any[] = [];
  isLoading = true;
  showPopup = false;
  showEditPopup = false;
  selectedBlog: any = null;
  selectedCategory: string = '';
  startDate: string = '';
  endDate: string = '';




  constructor(private blogService: Blog, private router: Router) { }

  ngOnInit() {
    console.log("Dashboard Loaded");
    this.loadBlogs();
  }

  loadBlogs() {
    this.blogService.getAllBlogs().subscribe({
      next: (res) => {
        console.log("Blogs received:", res);
        this.blogs = res || [];
      },
      error: (err) => {
        console.error(err);
        this.blogs = [];
      }
    });
  }

  deleteBlog(blogName: string) {
    this.blogService.deleteBlog(blogName).subscribe({
      next: (res) => {
        alert(res);
        this.loadBlogs(); // refresh
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  onCreateBlog() {
    this.showPopup = true;
    this.showEditPopup = false;
  }

  closePopup() {
    this.showPopup = false;
    this.showEditPopup = false;
  }

  editBlog(blog: any) {
    console.log("Edit clicked", blog);
    this.selectedBlog = blog;
    this.showEditPopup = true;
    this.showPopup = false;
  }

  loadBlogsByCategory() {
    if (!this.selectedCategory) {
      this.loadBlogs();
      return;
    }

    this.blogService.getBlogsByCategory(this.selectedCategory).subscribe({
      next: (res) => {
        console.log("Filtered Blogs:", res);
        this.blogs = res || [];
      },
      error: (err) => {
        console.error(err);
        this.blogs = [];
      }
    });
  }

  loadBlogsByDate() {

    if (!this.startDate || !this.endDate) {
      alert("Please select both start and end date");
      return;
    }
  
    this.blogService.getBlogsByDate(this.startDate, this.endDate)
      .subscribe({
        next: (res) => {
          console.log("Date Filtered Blogs:", res);
          this.blogs = res || [];
        },
        error: (err) => {
          console.error(err);
          this.blogs = [];
        }
      });
  }
  

}
