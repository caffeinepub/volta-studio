import Text "mo:core/Text";
import Array "mo:core/Array";
import Float "mo:core/Float";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    id : Nat;
    name : Text;
    price : Float;
    category : Text;
    description : Text;
    imageUrl : Text;
  };

  module Product {
    public func compareByPrice(product1 : Product, product2 : Product) : Order.Order {
      Float.compare(product1.price, product2.price);
    };
  };

  let products = Map.empty<Nat, Product>();

  // Sample data initialization
  public shared ({ caller }) func initialize() : async () {
    if (products.size() > 0) { Runtime.trap("Products are already initialized") };

    let sampleProducts : [Product] = [
      {
        id = 1;
        name = "Classic T-Shirt";
        price = 19.99;
        category = "Tops";
        description = "A comfortable, classic fit T-shirt.";
        imageUrl = "https://example.com/images/tshirt.jpg";
      },
      {
        id = 2;
        name = "Slim Jeans";
        price = 49.99;
        category = "Bottoms";
        description = "Modern slim-fit jeans for everyday wear.";
        imageUrl = "https://example.com/images/jeans.jpg";
      },
      {
        id = 3;
        name = "Hoodie";
        price = 39.99;
        category = "Tops";
        description = "Warm and cozy hoodie.";
        imageUrl = "https://example.com/images/hoodie.jpg";
      },
      {
        id = 4;
        name = "Denim Jacket";
        price = 59.99;
        category = "Outerwear";
        description = "Stylish denim jacket.";
        imageUrl = "https://example.com/images/denim_jacket.jpg";
      },
      {
        id = 5;
        name = "Baseball Cap";
        price = 14.99;
        category = "Accessories";
        description = "Classic cap for sunny days.";
        imageUrl = "https://example.com/images/cap.jpg";
      },
      {
        id = 6;
        name = "Sneakers";
        price = 69.99;
        category = "Accessories";
        description = "Comfortable sneakers for all occasions.";
        imageUrl = "https://example.com/images/sneakers.jpg";
      },
      {
        id = 7;
        name = "Skirt";
        price = 34.99;
        category = "Bottoms";
        description = "Elegant skirt for casual and formal events.";
        imageUrl = "https://example.com/images/skirt.jpg";
      },
      {
        id = 8;
        name = "Puffer Jacket";
        price = 79.99;
        category = "Outerwear";
        description = "Warm puffer jacket for cold weather.";
        imageUrl = "https://example.com/images/puffer_jacket.jpg";
      },
      {
        id = 9;
        name = "Sweater";
        price = 29.99;
        category = "Tops";
        description = "Soft and comfortable sweater.";
        imageUrl = "https://example.com/images/sweater.jpg";
      },
      {
        id = 10;
        name = "Shorts";
        price = 24.99;
        category = "Bottoms";
        description = "Casual shorts for summer.";
        imageUrl = "https://example.com/images/shorts.jpg";
      },
      {
        id = 11;
        name = "Scarf";
        price = 12.99;
        category = "Accessories";
        description = "Warm and stylish scarf.";
        imageUrl = "https://example.com/images/scarf.jpg";
      },
      {
        id = 12;
        name = "Raincoat";
        price = 54.99;
        category = "Outerwear";
        description = "Functional raincoat for wet weather.";
        imageUrl = "https://example.com/images/raincoat.jpg";
      },
    ];

    for (product in sampleProducts.values()) {
      products.add(product.id, product);
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getProductById(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) {
        Runtime.trap("Product with id " # id.toText() # " does not exist");
      };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        Text.equal(product.category, category);
      }
    );
  };
};
