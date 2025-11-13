import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const boats = [
    {
        id: 1,
        name: 'SEA RAY 500 SUNDANCER',
        description: 'Contoured lines and dramatic styling reveal a refined and powerful presence that will take your breath away.',
        picture: require('./img/sea_ray.jpg'),
    },
    {
        id: 2,
        name: 'FOUR WINNS HORIZON 180',
        description: 'A sporty look and refined details truly set the Horizon 180 above all others.',
        picture: require('./img/four_winns.jpg'),
    },
    {
        id: 3,
        name: 'FAIRLINE',
        description: 'Fairline delivers British luxury at sea — elegant design, meticulous craftsmanship, and powerful performance.',
        picture: require('./img/fairline.jpg'),
    },
    {
        id: 4,
        name: 'FLIPPER',
        description: 'Built for speed, agility, and all-weather durability, Flipper’s sleek lines and smart use of space make every trip an enjoyable adventure.',
        picture: require('./img/flipper.jpg'),
    },
    {
        id: 5,
        name: 'PRINCESS',
        description: 'Cutting-edge engineering, timeless styling, and exceptional seaworthiness for a truly premium yachting experience.',
        picture: require('./img/princess.jpg'),
    },
];

const BoatCard = ({ name, description, picture }) => {
    return (
        <View style={styles.card}>
            <View style={styles.imageBox}>
                <Image source={picture} style={styles.cardImage}  />
            </View>

            <View style={styles.contentContainer}>

                <View style={styles.titleRow}>
                    <FontAwesome6
                        name="sailboat"
                        size={18}
                        color="grey"
                        style={styles.icon}
                    />
                    <Text style={styles.title}>{name}</Text>
                </View>

                <Text style={styles.description}>{description}</Text>
            </View>
        </View>
    );
};

const Boat = () => {
    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.listContent}>
            <Text style={styles.header}>GetABoat - For Sale</Text>

            {boats.map((boat) => (
                <BoatCard
                    key={boat.id}
                    name={boat.name}
                    description={boat.description}
                    picture={boat.picture}
                />
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F7FAFC',
        paddingHorizontal: 16,
        paddingTop: 40,
    },
    listContent: {
        paddingBottom: 40,
    },


    header: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#2D3748',
        marginBottom: 24,
    },


    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,

    },
    imageBox: {
        width: '100%',
        height: 200,
        backgroundColor: '#E2E8F0',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    contentContainer: {
        padding: 16,
        alignItems: 'center',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    icon: {
        marginRight: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2D3748',
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: '#4A5568',
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default Boat;
