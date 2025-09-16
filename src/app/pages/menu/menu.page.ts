
import { Component, inject } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle,
  IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader,
  IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon, IonSearchbar,
  ToastController
} from '@ionic/angular/standalone';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService, Product } from 'src/app/shared/services/cart';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    // Ionic Components
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonSearchbar
],
})
export class MenuPage {
  private cartService = inject(CartService);
  private toast  = inject(ToastController);

  // original products list (untouched)
  menuItems: Product[] = [
    { id: 1, name: 'Cheese Burger', price: 450, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaPxqV3OVu6H1JmN1EGTx-l1Igkzm1REOEzA&s' },
    { id: 2, name: 'Pepperoni Pizza', price: 1200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_FtLkRWNB8PmyvwOqk3FIfwv9VUE77E5sHw&s' },
    { id: 3, name: 'Pasta Alfredo', price: 950, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyzx_8Cu6lIfem6DiJGa8FjsQdmN1p17ULzw&s' },
    { id: 4, name: 'Cold Drink', price: 120, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzFcTgHrwwW8ihRwSxzzoRl6yDlJNYhaQxtw&s' },
    { id: 5, name: 'French Fries', price: 200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvpR11n08KFrJwbwagUHN8--n8mffITpVOZw&s' },
    { id: 6, name: 'Chicken Wings', price: 600, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2a3y2a3QvCFOtefXtQKQxKBElNZNucEGttnp-dopOQRlzBsXuuN-bCMLcbLMUfVg-EAo&usqp=CAU' },
    { id: 7, name: 'Pizza', price: 640, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpvqeNSVq4aI8iRhq9YhvwZkFO_4X9VvB_CA&s' },
    { id: 8, name: 'BBQ Pizza', price: 3320, image: 'https://images.deliveryhero.io/image/fd-pk/LH/g66p-listing.jpg' },
    { id: 9, name: 'Supreme Pizza', price: 550, image: 'https://content3.jdmagicbox.com/comp/shillong/i4/9999px364.x364.190529213130.a8i4/catalogue/pizza-fast-food-shillong-fast-food-delivery-services-o36cb6iky8.jpg' },
    { id: 10, name: 'Megherita Pizza', price: 300, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdxy9LjSclWm0L_e1XHmblcdrYG9LpweLACw&s' },
    { id: 11, name: 'Cold Drink', price: 1100, image: 'https://media.istockphoto.com/id/1395736637/photo/spring-or-summer-cold-cocktail-raspberry-lemonade.jpg?s=612x612&w=0&k=20&c=Eim8oSm-ycxAVssFPrOVwWpeo6iOaoZkkglKrmbKSk4=' },
    { id: 12, name: 'Megherita Pizza', price: 1200, image: 'https://thumbs.dreamstime.com/b/soft-drinks-11566390.jpg' },
  ];
  filteredItems: Product[] = [...this.menuItems];
  searchQuery: string = '';
  onSearchChange(event: any) {
    const query = event.detail.value?.toLowerCase() || '';
    if (!query.trim()) {
      this.filteredItems = [...this.menuItems];
      return;
    }
    this.filteredItems = this.menuItems.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.price.toString().includes(query)
    );
  }
  async addToCart(item: Product): Promise<void> {
    this.cartService.addToCart(item);

    const toast = await this.toast.create({
      message: `${item.name} added to cart`,
      duration: 500,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });

    await toast.present();
  }
}
