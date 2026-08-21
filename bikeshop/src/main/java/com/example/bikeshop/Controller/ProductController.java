package com.example.bikeshop.Controller;

import com.example.bikeshop.Entity.Product;
import com.example.bikeshop.Repository.ProductRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.annotation.PostConstruct;
import java.util.List;

@RestController
public class ProductController {

    private final ProductRepository productRepository;

    public ProductController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Initialize 20 bike accessory products on app startup
    @PostConstruct
    public void init() {
        if (productRepository.count() == 0) {
            productRepository.saveAll(List.of(
                    new Product(null, "Helmet", "Lightweight bike helmet", 1500.0, "https://pngimg.com/uploads/motorcycle_helmets/motorcycle_helmets_PNG9660.png"),
                    new Product(null, "Bike Lock", "Heavy-duty lock", 800.0, "https://i5.walmartimages.com/asr/99b16df0-deec-4f75-825c-5b05b514214a_2.6170c5cf482c819f5d3e617e4d39c26f.jpeg"),
                    new Product(null, "Water Bottle", "Reusable water bottle", 300.0, "https://th.bing.com/th/id/OIP.wTUrDJQnM82T1gztp2jc3QHaHa?r=0&rs=1&pid=ImgDetMain"),
                    new Product(null, "Bike Gloves", "Comfort grip gloves", 600.0, "https://th.bing.com/th/id/OIP.-iwp6cnILSLCAN8KCOpWuwAAAA?r=0&rs=1&pid=ImgDetMain"),
                    new Product(null, "Saddle", "Comfort bike saddle", 2500.0, "https://images-na.ssl-images-amazon.com/images/I/61LcwW2CwNL._SL1000_.jpg"),
                    new Product(null, "Lights", "Front and rear lights", 900.0, "https://i.pinimg.com/originals/18/42/ba/1842ba48a8d22d57fde67a454db60eab.jpg"),
                    new Product(null, "Bell", "Loud bike bell", 250.0, "https://bikepackersmagazine.com/wp-content/uploads/2020/08/BONMIXC-Bike-Bell-Brass-Mini.jpg"),
                    new Product(null, "Cycling Computer", "Speed and distance tracker", 3500.0, "https://m.media-amazon.com/images/I/61hfqNruP0L._AC_SL1399_.jpg"),
                    new Product(null, "Pump", "Portable bike pump", 450.0, "https://th.bing.com/th/id/OIP.WLkJKLbfSdfaDw5eBOfVhAHaHa?r=0&rs=1&pid=ImgDetMain"),
                    new Product(null, "Chain", "Bike chain replacement", 700.0, "https://thumbs.dreamstime.com/z/bicycle-chain-white-background-56249907.jpg"),
                    new Product(null, "Tire Repair Kit", "Puncture repair kit", 350.0, "https://s3.us-west-1.wasabisys.com/nexavix/ecommerce/sacramento/gWvFBlW1-25097.jpg"),
                    new Product(null, "Mudguard", "Rear mudguard", 400.0, "https://m.media-amazon.com/images/I/61C8hpHjSYL._AC_SL1500_.jpg"),
                    new Product(null, "Kickstand", "Adjustable kickstand", 350.0, "https://m.media-amazon.com/images/I/71HZ+y53i4L._AC_SL1500_.jpg"),
                    new Product(null, "Handlebar Tape", "Comfort grip tape", 500.0, "https://th.bing.com/th/id/OIP.Ft-oZzwIYIZO9Zo5mb_jGAHaHa?r=0&rs=1&pid=ImgDetMain"),
                    new Product(null, "Bike Basket", "Front handlebar basket", 1200.0, "https://th.bing.com/th/id/OIP.kzsrUIFfuZsfhb56k8wDugHaHa?w=180&h=180&c=7&r=0&o=7&pid=1.7&rm=3"),
                    new Product(null, "Rear Rack", "Bike luggage rack", 1800.0, "https://th.bing.com/th/id/OIP.5ZNRz_jfywaCVB3XxIe_AQHaHa?r=0&rs=1&pid=ImgDetMain"),
                    new Product(null, "Cycling Jersey", "Breathable jersey", 2200.0, "https://litb-cgis.rightinthebox.com/images/640x640/202205/bps/product/inc/omsuws1653363613424.jpg?fmt=webp&v=1"),
                    new Product(null, "Cycling Shorts", "Padded shorts", 1500.0, "https://image.hm.com/assets/hm/1e/8e/1e8ea9f57674b30a809dde5f10177d6ee596b9ec.jpg?imwidth=820"),
                    new Product(null, "Sunglasses", "UV protection glasses", 900.0, "https://i5.walmartimages.com/asr/e3973872-c0dd-4e5e-931f-866b7abd81b6.41e911c992346a8d23c984e230c15a7f.jpeg"),
                    new Product(null, "Bike Multi-tool", "Multi-purpose tool", 1100.0, "https://m.media-amazon.com/images/I/81ktC5gsiTL.jpg"),
                    new Product(null, "Jacket", "Jacket", 1000.0, "https://img.shopstyle-cdn.com/sim/7e/1f/7e1fc1242df1d4f00eb1053b92e7ecf7_best/super-bikers-mens-motorbike-jacket-waterproof-cordura-textile-motorcycle-jacket-long-sleeve-zipper-hi-vis-bike-rider-jacket-as8.jpg")
            ));
        }
    }

    @GetMapping("/api/products")
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
}
