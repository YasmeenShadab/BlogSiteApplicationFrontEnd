
// import { Component, EventEmitter, Output } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Blog } from '../services/blog';
// import { Input } from '@angular/core';
// import { OnInit } from '@angular/core';

// @Component({
//   selector: 'app-add-blog',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './add-blog.html',
//   styleUrl: './add-blog.css',
// })
// export class AddBlog implements OnInit {

//   @Output() close = new EventEmitter<void>();
//   @Output() blogAdded = new EventEmitter<void>();
//   @Input() blogData: any = null;

//   blog = {
//     blogName: '',
//     id: 0,
//     category: '',
//     article: '',
//     authorName: ''
//   };
//   isEditMode = false;
//   blogId: number = 0;

//   constructor(private blogService: Blog) { }

//   ngOnInit() {
//     if (this.blogData) {
//       this.isEditMode = true;
//       this.blogId = this.blogData.id;

//       this.blog = {
//         blogName: this.blogData.blogName,
//         id: this.blogData.id,
//         category: this.blogData.category,
//         article: this.blogData.article,
//         authorName: this.blogData.authorName
//       };
//     }
//   }

//   saveBlog() {

//     if (this.isEditMode) {

//       this.blogService.updateBlog(this.blogId, this.blog)
//         .subscribe({
//           next: (res: any) => {

//             if (res === "Updated Blog Sucessfully") {
//               alert("Blog Sucessfully Updated");
//               this.blogAdded.emit();   // reload dashboard blogs
//               this.close.emit();       // close popup
//             }

//           },
//           error: (err) => {
//             console.error(err);
//           }
//         });

//     } else {

//       this.blogService.addBlog(this.blog)
//         .subscribe({
//           next: (res: any) => {
//             alert(res.message);
//             this.blogAdded.emit();
//             this.close.emit();
//           },
//           error: (err) => {
//             console.error(err);
//           }
//         });

//     }
//   }


//   closePopup() {
//     this.close.emit();
//   }
// }
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Blog } from '../services/blog';

@Component({
  selector: 'app-add-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-blog.html',
  styleUrl: './add-blog.css',
})
export class AddBlog {

  @Output() close = new EventEmitter<void>();
  @Output() blogAdded = new EventEmitter<void>();

  blog = {
    id:0,
    blogName: '',
    category: '',
    article: '',
    authorName: ''
  };

  constructor(private blogService: Blog) {}

  addBlog(form: any) {

    if (form.invalid) {
      return;
    }
  
    this.blogService.addBlog(this.blog).subscribe({
      next: (res: any) => {
        alert(res.message);
        this.blogAdded.emit();
        this.close.emit();
      },
      error: (err) => console.error(err)
    });
  }
  
  closePopup() {
    this.close.emit();
  }
}
