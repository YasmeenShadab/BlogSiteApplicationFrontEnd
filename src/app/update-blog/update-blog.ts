import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Blog } from '../services/blog';
import { Input } from '@angular/core';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-update-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-blog.html',
  styleUrl: './update-blog.css',
})
export class UpdateBlog implements OnInit {

  @Input() blogData: any;
  @Output() close = new EventEmitter<void>();
  @Output() blogUpdated = new EventEmitter<void>();

  blogId!: number;

  blog = {
    id:'',
    blogName: '',
    category: '',
    article: '',
    authorName: ''
  };

  constructor(private blogService: Blog) {}

  ngOnInit() {
    this.blogId = this.blogData.id;

    this.blog = {
      id: this.blogData.id,
      blogName: this.blogData.blogName,
      category: this.blogData.category,
      article: this.blogData.article,
      authorName: this.blogData.authorName
    };
  }

  updateBlog(form: any) {

    if (form.invalid) {
      return;
    }
  
    this.blogService.updateBlog(this.blogId, this.blog).subscribe({
      next: (res: any) => {
        if (res === "Updated Blog Sucessfully") {
          alert("Blog Successfully Updated");
          this.blogUpdated.emit();
          this.close.emit();
        }
      },
      error: (err) => console.error(err)
    });
  }
  
  closePopup() {
    this.close.emit();
  }
}
