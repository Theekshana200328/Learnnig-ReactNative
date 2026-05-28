import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  /* const products = [
    {
      id: 1,
      name: "IPhone 14 Pro Max",
      price: "Rs140,000.00",
      image:
        "https://idealz.lk/wp-content/uploads/2025/09/iphone-17-pro-cosmicorange.jpg",
    },
    {
      id: 2,
      name: "Headphones",
      price: "Rs8500.00",
      image: "https://www.laptop.lk/wp-content/uploads/2025/01/Hedset.jpg",
    },
    {
      id: 3,
      name: "Google Pixel 7 Pro",
      price: "Rs135,000.00",
      image:
        "https://xmobile.lk/wp-content/uploads/2023/10/Google-Pixel-7-Pro-12GB-RAM-128GB-2.png",
    },
  ];*/

  const [products, setProducts] = useState([]);
  async function loadMore() {
    const response = await fetch("https://dummyjson.com/products?limit=10");

    if (response.ok) {
      const data = await response.json();
      setProducts(data.products);
    }
  }

  useEffect(() => {
    loadMore();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTxt}>Products </Text>

      {/* <Button
        title="Load More..."
        onPress={() => {
          loadMore();
        }}
      /> */}

      <FlatList
        data={products}
        renderItem={({ item }) => {
          return (
            <View style={styles.itemBg}>
              <Image
                source={{ uri: item.thumbnail }}
                style={styles.productImg}
              />

              <View style={styles.detailView}>
                <Text style={styles.nameTxt}>{item.name}</Text>
                <Text style={styles.priceTxt}>{item.price}</Text>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  headerTxt: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0f1816",
  },
  itemBg: {
    backgroundColor: "#e8f2fd",
    borderRadius: 10,
    marginTop: 10,
    padding: 10,
    flexDirection: "row",
  },
  productImg: {
    height: 70,
    width: 70,
    borderRadius: 100,
  },
  nameTxt: {
    fontWeight: "bold",
  },
  priceTxt: {
    color: "#606d63",
  },
  detailView: {
    marginLeft: 10,
    justifyContent: "center",
    gap: 5,
  },
});
