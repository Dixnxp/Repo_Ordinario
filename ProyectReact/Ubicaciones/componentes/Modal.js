    import { Modal, View, Text, StyleSheet } from "react-native";

    export default () => {
        <Modal
            animationType="slide"
            transparent={true}
            visible={true}
        >
            <View style={styles.center}> 
                <View style={styles.modalView}>
                    <Text>❤️❤️</Text>
                </View>
            </View>
        </Modal>
    };

const styles = StyleSheet.create({
  modalView: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 5,
    shadowColor: "#000",
    shadowOffset:{
      width: 0,
      height: 10,
    },
  },
  center:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});