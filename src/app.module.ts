import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './product/product.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://xmmegic_db_user:1JEqxxXJs1KYLZWJ@cluster0.lwjafhr.mongodb.net/?appName=Cluster0'),
    ProductModule,
  ],
})
export class AppModule {}