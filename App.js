import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SectionList, TouchableOpacity, Image, Button, Alert } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

const datasource = [
  {
    data: [
      {key: 'Pikachu', cardNum: 25},
      {key: 'Voltorb', cardNum: 100},
    ],
    title: "ELECTRIC",
    icon: "bolt",
    bgcolor: "#F7D02C",
    textcolor: "#7A5C00",
  },
  {
    data: [
      {key: 'Charmander', cardNum: 4},
      {key: 'Growlithe', cardNum: 58},
    ],
    title: "FIRE",
    icon: "fire",
    bgcolor: "#F08030",
    textcolor: "#FFFFFF",
  },
  {
    data: [
      {key: 'Squirtle', cardNum: 7},
      {key: 'Psyduck', cardNum: 54},
    ],
    title: "WATER",
    icon: "droplet",
    bgcolor: "#6390F0",
    textcolor: "#FFFFFF",
  },
];

const renderItem = ({item, section}) => {
  const imageUrl = "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_" + item.cardNum + "-2x.png";

  return (
      <TouchableOpacity
          style={[styles.opacityStyle, {backgroundColor: section.bgcolor}]}
          onPress={() => Alert.alert(item.key + " is selected!")}
      >
        <Text style={styles.textStyle}>{item.key}</Text>
        <Image source={{uri: imageUrl}} style={styles.imageStyle} />
      </TouchableOpacity>
  );
};

export default function App() {
  return (
      <View style={styles.container}>
        <View style={styles.buttonView}>
          <Button title="Add Pokemon" />
        </View>

        <SectionList
            sections={datasource}
            renderItem={renderItem}
            contentContainerStyle={{padding: 10}}
            renderSectionHeader={({section: {title, icon, bgcolor, textcolor}}) => (
                <View style={[styles.headerView, {backgroundColor: bgcolor}]}>
                  <FontAwesome6 name={icon} size={20} color={textcolor} />
                  <Text style={[styles.headerText, {color: textcolor}]}>{title}</Text>
                </View>
            )}
        />
        <StatusBar style="auto" />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 40,
    marginBottom: 20,
  },
  buttonView: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  headerView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    padding: 5,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  opacityStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    padding: 10,
  },
  textStyle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  imageStyle: {
    width: 160,
    height: 223,
  },
});