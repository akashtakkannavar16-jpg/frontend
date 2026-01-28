import React from "react";
import "./App.css"
import Bottom from "./components/Bottom";
const MedicalMenu = () => {
  const medicines = [
    { id: 1, name: "Paracetamol", category: "Pain Relief", price: "₹20",resimage:"https://png.pngtree.com/png-clipart/20240619/original/pngtree-drug-capsule-pill-from-prescription-in-drugstore-pharmacy-for-treatment-health-png-image_15366552.png" },

    
    { id: 2, name: "Cetirizine", category: "Allergy", price: "₹15",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Ab8LMsIZros0E3dLEeLZw4oR76wx-woN7Q&s"},
    { id: 3, name: "Amoxicillin", category: "Antibiotic", price: "₹60", resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGLtgairOP3DnifjBpf-QcpuKo3b6ayyO07A&s"},
    { id: 4, name: "Vitamin C", category: "Supplements", price: "₹50",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp1FPHvU1JR6-rh3pAdl1VTNMK9CefFZnRjA&s" },
    { id: 5, name: "itraconogel", category: "Allergy", price: "₹150",resimage:"https://derma.pk/cdn/shop/files/Itralox-itraconazole-capsule-2.webp"},
    { id: 6, name: "glimipride", category: "sugar", price: "₹135",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIxwjt_oW0mIJmXn5Btdsmo53fGvma9Zg0HA&s"},
    { id: 7, name: "telmikind 40", category: "blood presser", price: "₹85",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4I2Ot_Q9phyzmV9aWSG9wl6jN2tlbZgvt2A&s"},
    { id: 8, name: "skin lite", category: "growth skin beauty", price: "₹158",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx1esJsgR3fSYgikTzzLRghoXNlZxrQ5d3sg&s"},
    { id: 9, name: "cital syp", category: "hit clear", price: "₹158",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkZ1Jh-6Y9H5N5tAWbD5J0Rke_rMCaPN4PhA&s"},
    { id:10, name: "zerodol sp", category: "pain killer", price: "₹152",resimage:"https://images.apollo247.in/pub/media/catalog/product/z/e/zer0004.jpg?tr=q-80,f-webp,w-400,dpr-3,c-at_max%20400w"},
    { id:11, name: "avil inj", category: "staryde", price: "₹32",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZdeBatE8yMMG2jYTmxZsJzTtFgE0C_ArJQw&s"},
    { id:11, name: "dermi 5", category: "fungle inspection", price: "₹40",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2SgxX81EzrtY9DQxVVC4OT6P8AiTfh6kEYw&s"},


{ id:12, name: "emset inj", category: "ondastiran", price: "₹12",resimage:"https://5.imimg.com/data5/OJ/IO/MY-27576565/emeset-injection-500x500.jpg"},


{ id:13, name: "kofarest syp ", category: "ambroxil", price: "₹138",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTDQ9vWllwEq4uY4248upPAKcUQqWm0Rir5w&s"},


{ id:14, name: "tusq dx syp", category: "dexomethoson", price: "₹158",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsCvkGepJDSDNxCvCi6JdZu7aAvjBb0RUv-Q&s"},
{ id:15, name: "motelkast", category: "antibiotic", price: "₹10",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJG3uMivl5JLJiKiShtPgvJbuLdgT2WuXleQ&s"},
{ id:16, name: "ascoril", category: "ambroxil", price: "₹99",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJNzCkGGDpQdE6r7CBLUS1MyoBs-HY5kNwUw&s"},
{ id:17, name: "azithromycin", category: "alargy", price: "₹58",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdQvn1T4jL6PfT-OYR6PH8ha3fzhb0qO29gA&s"},
{ id:18, name: "omez", category: "gastic", price: "₹60",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZY30hTr8xnV_0zDE1EaMQG9FahxcPyNUK8Q&s"},
{ id:19, name: "ors", category: "energy", price: "₹20",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO4_X8wd5Un5Rbi0CPIF1dNK7bJWbtTipHQA&s"},
{ id:20, name: "candid cream", category: "skin alargy", price: "₹180",resimage:"https://m.media-amazon.com/images/I/51YiAQD6fPL._AC_UF894,1000_QL80_.jpg"},
{ id:21, name: "betnovate cream", category: "baclopen", price: "₹30",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkNgr2S9UPtAJilzX_CGPN_4rzOu83BrxQcQ&s"},
{ id:22, name: "calcimax p", category: "calcium", price: "₹58",resimage:"https://static.oxinis.com/healthmug/image/product/117674-1-1000.webp"},
{ id:23, name: "zincovit", category: "zinc", price: "₹168",resimage:"https://assets.truemeds.in/Images/ProductImage/TM-SYUP1-008212/zincovit-syrup-200ml_zincovit-syrup-200ml--TM-SYUP1-008212_1.png?width=320"},
{ id:24, name: "shelcal", category: "calcium", price: "80",resimage:"https://images.apollo247.in/pub/media/catalog/product/S/H/SHE0015_1_1.jpg"},
{ id:25, name: "neurobion", category: "vitamins", price: "₹40",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1jdPUOrAVqFBRbfGbZUwv1x9nksGIFVm52A&s"},
{ id:26, name: "dolo", category: "paracetamol", price: "₹30",resimage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp64I1Rg819QCNlxcUqfWJBWS2wJZ6HaMORw&s"},








  ];

  return (
    <div style={styles.container}>

      <h1 style={styles.title} className="a1">🏥Akash medical store </h1>
      <input type="text"  placeholder="Search items  " className="search-bar"/>

      <div style={styles.menu} className="b1">
        {medicines.map((item) => (
          <div key={item.id} style={styles.card}>
            
            <img src={item.resimage} className="logo-syle"/>

            <p>Category: {item.category}</p>
            <p>Price: {item.price}</p>
            <button style={styles.button}>Add to Cart</button>
          </div>
        ))}
      </div>
      
            <Bottom/>
    </div>
  );
};



const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
    textsize:"200px",
    
   
  },
  title: {
    textAlign: "center",
    color: "#2c3e50",
  },
  menu: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
   
  },
  button: {
    marginTop: "10px",
    padding: "8px",
    width: "100%",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#27ae60",
    color: "#fff",
    cursor: "pointer",
  },
  b1:{
    boxShadow:"20px",
  }
};

export default MedicalMenu;