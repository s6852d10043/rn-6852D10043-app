import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      // เมื่อครบ 3 วินาที ให้เปลี่ยนหน้าไปที่หน้าคำนวณเงินทันที
      router.replace("/taxi_fare");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* ส่วนตรงกลาง: โลโก้แอปแท็กซี่และชื่อแอป */}
      <View style={styles.mainContent}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3448/3448339.png",
          }}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Taxi Fare Calculator</Text>
        <Text style={styles.subtitle}>คำนวณค่าโดยสารแท็กซี่</Text>

        {/* แอนิเมชันวงล้อโหลดสีเหลืองส้ม */}
        <ActivityIndicator size="large" color="#FFB300" style={styles.loader} />
      </View>

      {/* ส่วนล่างสุด: ข้อมูลผู้พัฒนา (นักศึกษา) */}
      <View style={styles.footer}>
        <Image
          // ใส่รูป me.png
          source={require("../../assets/images/me.png")}
          style={styles.profileImg}
        />
        <Text style={styles.developerText}>พัฒนาโดย</Text>
        <Text style={styles.studentInfo}>6852D10043 ธัญพิสิษฐ์ กงพูน</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 50,
  },
  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2196F3",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#757575",
    marginBottom: 30,
  },
  loader: {
    marginTop: 10,
  },
  footer: {
    alignItems: "center",
  },
  profileImg: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  developerText: {
    fontSize: 12,
    color: "#424040",
  },
  studentInfo: {
    fontSize: 14,
    fontWeight: "600",
    color: "#424242",
    marginTop: 2,
  },
});
