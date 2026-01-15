import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
export default function App() {
  const [phone, setPhone] = useState('');

  // Hàm xử lý nhập số điện thoại
  const handlePhoneChange = (text) => {
    // Chỉ cho nhập số
    const onlyNumber = text.replace(/[^0-9]/g, '');

    // Giới hạn 10 số
    if (onlyNumber.length <= 10) {
      setPhone(onlyNumber);
    }
  };

  const isValid = phone.length === 10;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng Nhập</Text>
      <Text style={styles.heading}>Nhập số điện thoại</Text>
      <Text style={styles.description}>
        Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản tại OneHousing Pro
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập số điện thoại của bạn"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={handlePhoneChange}
        maxLength={10}
      />

      <TouchableOpacity
        style={[
          styles.button,
          isValid && styles.buttonActive
        ]}
        disabled={!isValid}
      >
        <Text
          style={[
            styles.buttonText,
            isValid && styles.buttonTextActive
          ]}
        >
          Tiếp tục
        </Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 24,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },

  heading: {
    marginTop: 60,
    fontSize: 18,
    fontWeight: 'bold',
  },

  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    marginTop: 24,
    fontSize: 16,
    paddingVertical: 8,
  },

  button: {
    backgroundColor: '#ddd',
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },

  buttonActive: {
    backgroundColor: 'green',
  },

  buttonText: {
    color: '#999',
    fontSize: 16,
    fontWeight: 'bold',
  },

  buttonTextActive: {
    color: '#fff',
  },
});

