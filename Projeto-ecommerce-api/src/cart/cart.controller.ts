import { Controller, Get, Post, Delete, Body, Param, Patch } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get(':userId')
  getCart(@Param('userId') userId: string) {
    return this.cartService.getCart(userId);
  }

  @Post(':userId')
  addToCart(@Param('userId') userId: string, @Body() addToCartDto: AddToCartDto) {
    return this.cartService.addToCart(userId, addToCartDto);
  }

  @Delete(':userId/items/:productId')
  removeFromCart(@Param('userId') userId: string, @Param('productId') productId: string) {
    return this.cartService.removeFromCart(userId, productId);
  }

  @Delete(':userId')
  clearCart(@Param('userId') userId: string) {
    return this.cartService.clearCart(userId);
  }

  @Patch(':userId/items/:productId')
  updateQuantity(
    @Param('userId') userId: string,
    @Param('productId') productId: string,
    @Body('quantidade') quantidade: number,
  ) {
    return this.cartService.updateQuantity(userId, productId, quantidade);
  }
}
