import React, { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function TaxiFareScreen() {
  const [distance, setDistance] = useState<string>("");
  const [trafficTime, setTrafficTime] = useState<string>("");
  const [totalFare, setTotalFare] = useState<number>(0);

  // ฟังก์ชันคำนวณเงินแบบขั้นบันไดตามโจทย์มิดเทอม
  const calculateFare = () => {
    Keyboard.dismiss(); // ซ่อนแป้นพิมพ์อัตโนมัติ

    // บังคับทำ Validation เช็คค่าว่าง
    if (!distance.trim() || !trafficTime.trim()) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบถ้วนทุกช่อง");
      return;
    }

    const distNum = parseFloat(distance);
    const timeNum = parseFloat(trafficTime);

    // เช็คกรณีเป็นตัวหนังสือตัวเลขติดลบ หรือค่าที่ใช้งานไม่ได้
    if (isNaN(distNum) || isNaN(timeNum) || distNum < 0 || timeNum < 0) {
      Alert.alert(
        "ข้อผิดพลาด",
        "กรุณากรอกตัวเลขที่มากกว่าหรือเท่ากับ 0 เท่านั้น",
      );
      return;
    }

    if (distNum === 0) {
      setTotalFare(0);
      return;
    }

    let fare = 35; // กิโลเมตรแรกคิด 35 บาทตายตัว
    let remaining = distNum - 1;

    // กม.ที่ 2 - 10 (คิดกิโลเมตรละ 6.50 บาท มีได้ไม่เกิน 9 กม.)
    if (remaining > 0) {
      const km = Math.min(remaining, 9);
      fare += km * 6.5;
      remaining -= km;
    }
    // กม.ที่ 11 - 20 (คิดกิโลเมตรละ 7.00 บาท มีได้ไม่เกิน 10 กม.)
    if (remaining > 0) {
      const km = Math.min(remaining, 10);
      fare += km * 7.0;
      remaining -= km;
    }
    // กม.ที่ 21 - 40 (คิดกิโลเมตรละ 8.00 บาท มีได้ไม่เกิน 20 กม.)
    if (remaining > 0) {
      const km = Math.min(remaining, 20);
      fare += km * 8.0;
      remaining -= km;
    }
    // กม.ที่ 41 - 60 (คิดกิโลเมตรละ 8.50 บาท มีได้ไม่เกิน 20 กม.)
    if (remaining > 0) {
      const km = Math.min(remaining, 20);
      fare += km * 8.5;
      remaining -= km;
    }
    // กม.ที่ 61 - 80 (คิดกิโลเมตรละ 9.00 บาท มีได้ไม่เกิน 20 กม.)
    if (remaining > 0) {
      const km = Math.min(remaining, 20);
      fare += km * 9.0;
      remaining -= km;
    }
    // กม.ที่ 81 ขึ้นไป (คิดกิโลเมตรละ 10.50 บาท)
    if (remaining > 0) {
      fare += remaining * 10.5;
    }

    // บวกเพิ่มเติมสำหรับเวลารถติด นาทีละ 3 บาท
    fare += timeNum * 3;

    setTotalFare(fare);
  };

  // ปุ่มเคลียร์ข้อมูลล้างค่า (Reset) ตามเงื่อนไขข้อที่ 8
  const handleCancel = () => {
    setDistance("");
    setTrafficTime("");
    setTotalFare(0);
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        {/* Custom Header ด้านบนสีเหลืองส้ม */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Taxi Fare</Text>
        </View>

        {/* ตัวเนื้อหาฟอร์มจัดแนวให้อยู่ตรงกลางตาม Mockup */}
        <View style={styles.content}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3448/3448339.png",
            }}
            style={styles.taxiImage}
            resizeMode="contain"
          />

          <Text style={styles.mainTitle}>คำนวณค่าโดยสารแท็กซี่</Text>

          {/* ช่องรับข้อมูลระยะทาง */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>ระยะทาง (กิโลเมตร) 🛣️</Text>
            <TextInput
              style={styles.input}
              placeholder="กรุณากรอกระยะทาง"
              keyboardType="numeric"
              value={distance}
              onChangeText={setDistance}
            />
          </View>

          {/* ช่องรับข้อมูลเวลารถติด */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>เวลารถติด (นาที) ⏰</Text>
            <TextInput
              style={styles.input}
              placeholder="กรุณากรอกเวลารถติด"
              keyboardType="numeric"
              value={trafficTime}
              onChangeText={setTrafficTime}
            />
          </View>

          {/* ปุ่มสีส้มสำหรับคำนวณ */}
          <TouchableOpacity style={styles.btnCalculate} onPress={calculateFare}>
            <Text style={styles.btnTextWhite}>คำนวณค่าโดยสาร</Text>
          </TouchableOpacity>

          {/* ปุ่มสีเทาสำหรับยกเลิก */}
          <TouchableOpacity style={styles.btnCancel} onPress={handleCancel}>
            <Text style={styles.btnTextWhite}>ยกเลิก</Text>
          </TouchableOpacity>

          {/* กล่องสีครีมแสดงผลลัพธ์ท้ายหน้าจอ */}
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>ค่าโดยสารแท็กซี่</Text>
            <Text style={styles.resultValue}>{totalFare.toFixed(2)}</Text>
            <Text style={styles.resultUnit}>บาท</Text>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F8", // พื้นหลังอมแดงเรื่อๆ ตามภาพต้นแบบ
  },
  header: {
    backgroundColor: "#FFC107",
    height: 90,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 30,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  taxiImage: {
    width: 140,
    height: 100,
    marginBottom: 15,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 25,
  },
  inputGroup: {
    width: "100%",
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 5,
  },
  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 6,
    paddingHorizontal: 15,
    backgroundColor: "#FFF",
    fontSize: 15,
  },
  btnCalculate: {
    width: "100%",
    height: 48,
    backgroundColor: "#FFB300",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  btnCancel: {
    width: "100%",
    height: 48,
    backgroundColor: "#9E9E9E",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 25,
  },
  btnTextWhite: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultCard: {
    width: "100%",
    backgroundColor: "#FFE082",
    borderRadius: 8,
    paddingVertical: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD54F",
  },
  resultLabel: {
    fontSize: 14,
    color: "#5D4037",
    fontWeight: "600",
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#D84315",
  },
  resultUnit: {
    fontSize: 14,
    color: "#5D4037",
    marginTop: 5,
  },
});
