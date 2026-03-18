import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  ImageBackground,
  Image,
  FlatList,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab } from '../../Components/Tabs';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Mock data
const TOP_3 = [
  { rank: 2, name: 'Shalini Nair', aum: '5.2 Cr', image: Images.profile_picture },
  { rank: 1, name: 'Priya Menon', aum: '5.2 Cr', image: Images.profile_picture },
  { rank: 3, name: 'J C Daniel', aum: '5.2 Cr', image: Images.profile_picture },
];

const LEADERBOARD_DATA = [
  { rank: 4, name: 'Priya Menon', aum: '3.7 Cr', growth: '+6%', image: Images.profile_picture },
  { rank: 5, name: 'Rajesh Gupta', aum: '3.5 Cr', growth: '+2%', image: Images.profile_picture },
  { rank: 6, name: 'Rajesh Gupta', aum: '3.5 Cr', growth: '+2%', image: Images.profile_picture },
  { rank: 7, name: 'Rajesh Gupta', aum: '3.5 Cr', growth: '+2%', image: Images.profile_picture },
  { rank: 8, name: 'Rajesh Gupta', aum: '3.5 Cr', growth: '+2%', image: Images.profile_picture },
  { rank: 9, name: 'Rajesh Gupta', aum: '3.5 Cr', growth: '+2%', image: Images.profile_picture },
  { rank: 10, name: 'Rajesh Gupta', aum: '3.5 Cr', growth: '+2%', image: Images.profile_picture },
];

const MY_RANK = {
  rank: 12,
  aum: '2.3 Cr',
  growth: '+8%',
};

const BADGES = [
  {
    id: 1,
    title: 'AUM Builder',
    image: Images.aum,
    description: 'Crossed ₹2 Cr in AUM',
    unlocked: true,
    progress: null,
    total: null,
    current: null,
  },
  {
    id: 2,
    title: 'SIP King',
    image: Images.aum,
    description: 'Achieved 150 active SIPs',
    unlocked: true,
    progress: null,
    total: null,
    current: null,
  },
  {
    id: 3,
    title: 'Client Builder',
    image: Images.aum,
    description: 'Unlock at 50 clients',
    unlocked: false,
    progress: 68,
    total: 50,
    current: 34,
  },
  {
    id: 4,
    title: 'Top Performer',
    image: Images.aum,
    description: 'Unlock when you reach Top 10% AUM',
    unlocked: false,
    progress: null,
    total: null,
    current: null,
  },
];

const LeaderBoard: React.FC = () => {
  const [selectedBadge, setSelectedBadge] = useState<any>(null);
  const [badgeModalVisible, setBadgeModalVisible] = useState(false);

  const _onBadgePress = (badge: any) => {
    setSelectedBadge(badge);
    setBadgeModalVisible(true);
  };

  const _closeBadgeModal = () => {
    setBadgeModalVisible(false);
    setSelectedBadge(null);
  };

  const _renderLeaderBoardItem = ({ item }: { item: any }) => (
    <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
      <View style={[Styles.rowCenter]}>
        <Text
          style={[
            Styles.rubikRegular,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorPrimary,
            Styles.marginRight16,
          ]}
        >
          #{item.rank}
        </Text>
        <Image source={item.image} style={[Styles.heightWidth16, Styles.marginRight8]} />
        <Text
          style={[Styles.rubikRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorCynder]}
        >
          {item.name}
        </Text>
      </View>
      <Text
        style={[Styles.rubicRegualr, Styles.fontSize12, Styles.lineHeight16, Styles.colorCynder]}
      >
        {item.aum}
      </Text>
      <Text
        style={[
          Styles.rubikRegular,
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.colorCynder,
          Styles.marginLeft12,
        ]}
      >
        {item.growth}
      </Text>
    </View>
  );

  const _renderBadge = (badge: any) => (
    <TouchableOpacity
      key={badge.id}
      activeOpacity={CONSTANTS.activeOpacity}
      onPress={() => _onBadgePress(badge)}
      style={[
        Styles.marginBottom16,
        Styles.padding16,
        Styles.center,
        Styles.backgroundColorWhiteOpacity43,
        Styles.borderWidth1,
        Styles.borderColorWhite,
        Styles.borderRadius24,
        Styles.width156,
      ]}
    >
      <Text
        style={[
          Styles.rubikMedium,
          Styles.fontSize14,
          Styles.lineHeight16,
          Styles.marginBottom4,
          Styles.colorCynder,
        ]}
      >
        {badge.title}
      </Text>

      <Text
        style={[
          Styles.rubikRegular,
          Styles.fontSize10,
          Styles.lineHeight16,
          Styles.colorCynder,
          Styles.textAlignCenter,
        ]}
      >
        {badge.description}
      </Text>
      <Image source={badge.image} style={[Styles.height62, Styles.width52]} />
      {!badge.unlocked && badge.current != null && (
        <Text
          style={[Styles.rubikRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorCynder]}
        >
          You: {badge.current}/{badge.total}
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          {/* Header */}
          <View style={[Styles.paddingTop20, Styles.paddingHorizontal16]}>
            <HeaderTab
              navigationEnabled={true}
              type={2}
              title={''}
              screen_name={'Leaderboard & Badges'}
            />
          </View>
          <ScrollView
            style={[Styles.flexOne, Styles.paddingHorizontal16]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            <View style={[Styles.alignItemsCenter, Styles.marginBottom32, Styles.marginTop32]}>
              <View style={[Styles.rowSpace, Styles.width220]}>
                <View style={[Styles.center, { marginBottom: -scaleWidth(30) }]}>
                  <Image
                    source={TOP_3[1].image}
                    style={[
                      Styles.heightWidth32,
                      Styles.borderWidth2,
                      Styles.borderColorWhite,
                      Styles.borderRadius32,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.colorCynder,
                      Styles.marginTop2,
                    ]}
                  >
                    {TOP_3[1].name}
                  </Text>
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize8,
                      Styles.lineHeight12,
                      Styles.colorGraniteGray,
                    ]}
                  >
                    AUM: <Text style={[Styles.rubicMedium]}>₹{TOP_3[1].aum}</Text>
                  </Text>
                </View>
                <View style={[Styles.center]}>
                  <Image
                    source={TOP_3[1].image}
                    style={[
                      Styles.heightWidth32,
                      Styles.borderWidth2,
                      Styles.borderColorWhite,
                      Styles.borderRadius32,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.colorCynder,
                      Styles.marginTop2,
                    ]}
                  >
                    {TOP_3[1].name}
                  </Text>
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize8,
                      Styles.lineHeight12,
                      Styles.colorGraniteGray,
                    ]}
                  >
                    AUM: <Text style={[Styles.rubicMedium]}>₹{TOP_3[1].aum}</Text>
                  </Text>
                </View>
                <View style={[Styles.center, { marginBottom: -scaleWidth(70) }]}>
                  <Image
                    source={TOP_3[1].image}
                    style={[
                      Styles.heightWidth32,
                      Styles.borderWidth2,
                      Styles.borderColorWhite,
                      Styles.borderRadius32,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.colorCynder,
                      Styles.marginTop2,
                    ]}
                  >
                    {TOP_3[1].name}
                  </Text>
                  <Text
                    style={[
                      Styles.rubikRegular,
                      Styles.fontSize8,
                      Styles.lineHeight12,
                      Styles.colorGraniteGray,
                    ]}
                  >
                    AUM: <Text style={[Styles.rubicMedium]}>₹{TOP_3[1].aum}</Text>
                  </Text>
                </View>
              </View>
              <Image
                source={Images.podium}
                style={{
                  width: scaleWidth(260),
                  height: scaleWidth(180),
                  zIndex: 1,
                }}
                resizeMode="contain"
              />

              <View
                style={[
                  {
                    marginTop: -scaleWidth(90),
                  },
                  Styles.width328,
                  Styles.borderRadius20,
                  Styles.paddingTop16,
                  Styles.borderWidth1,
                  Styles.borderColorWhite,
                  Styles.backgroundColorWhiteOpacity43,
                  Styles.overFlow,
                  Styles.zeroZindex1,
                ]}
              >
                <FlatList
                  data={LEADERBOARD_DATA}
                  bounces={false}
                  overScrollMode={'never'}
                  contentContainerStyle={[Styles.paddingHorizontal16]}
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  renderItem={_renderLeaderBoardItem}
                  keyExtractor={(item) => item.rank.toString()}
                  scrollEnabled={false}
                />
                <View
                  style={[
                    Styles.borderRadius16,
                    Styles.paddingHorizontal16,
                    Styles.paddingVertical12,
                    Styles.backgroundColorWhiteOpacity43,
                    Styles.borderWidth1,
                    Styles.borderColorWhite,
                    Styles.rowCenter,
                  ]}
                >
                  <Text
                    style={[
                      Styles.rubikSemibold,
                      Styles.fontSize18,
                      Styles.lineHeight26,
                      Styles.colorPrimary,
                      Styles.marginRight16,
                    ]}
                  >
                    #{MY_RANK.rank}
                  </Text>
                  <View style={[Styles.flexOne]}>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorCynder,
                      ]}
                    >
                      You are currently #{MY_RANK.rank} in AUM with{' '}
                      <Text style={[Styles.rubikMedium]}>{MY_RANK.aum} </Text>({MY_RANK.growth} this
                      month)
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* My Achievements Section */}
            <View style={[]}>
              <Text
                style={[
                  Styles.rubicRegualr,
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorCynder,
                  Styles.marginBottom16,
                ]}
              >
                My Achievements
              </Text>

              <View style={[Styles.row, Styles.flexWrap, { justifyContent: 'space-between' }]}>
                {BADGES.map((badge) => _renderBadge(badge))}
              </View>
            </View>

            <View style={[Styles.paddingBottom32]} />
          </ScrollView>
        </ImageBackground>
      </View>

      {/* Badge Detail Modal */}
      <Modal
        statusBarTranslucent
        animationType={'fade'}
        transparent={true}
        visible={badgeModalVisible}
        onRequestClose={_closeBadgeModal}
      >
        <View style={[Styles.flexOne, Styles.center, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <View
            style={[
              {
                backgroundColor: COLORS.PURE_WHITE,
                borderRadius: scaleWidth(24),
                width: '85%',
                paddingVertical: scaleWidth(32),
                paddingHorizontal: scaleWidth(24),
              },
              Styles.alignItemsCenter,
            ]}
          >
            {selectedBadge && (
              <>
                <View
                  style={[
                    {
                      width: scaleWidth(80),
                      height: scaleWidth(80),
                      borderRadius: scaleWidth(40),
                      backgroundColor: selectedBadge.unlocked ? selectedBadge.iconColor : '#B0BEC5',
                    },
                    Styles.center,
                  ]}
                >
                  <Icon name={'star'} size={CONSTANTS.Width40} color={COLORS.PURE_WHITE} />
                </View>

                <Text
                  style={[
                    Styles.rubikMedium,
                    Styles.fontSize18,
                    Styles.colorCynder,
                    Styles.marginTop16,
                  ]}
                >
                  {selectedBadge.title}
                </Text>

                {selectedBadge.current != null && (
                  <View style={[Styles.marginTop16, { width: '100%' }]}>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        Styles.fontSize14,
                        { color: '#666666' },
                        Styles.marginBottom8,
                      ]}
                    >
                      Progress: {selectedBadge.current} / {selectedBadge.total} Clients
                    </Text>
                    <View
                      style={[
                        {
                          height: scaleWidth(8),
                          backgroundColor: '#E0E0E0',
                          borderRadius: scaleWidth(4),
                          width: '100%',
                        },
                      ]}
                    >
                      <View
                        style={[
                          {
                            height: scaleWidth(8),
                            backgroundColor: COLORS.PRIMARY_COLOR,
                            borderRadius: scaleWidth(4),
                            width: `${selectedBadge.progress}%`,
                          },
                        ]}
                      />
                    </View>
                    <Text
                      style={[
                        Styles.rubikRegular,
                        { fontSize: scaleWidth(11), color: '#999999' },
                        Styles.marginTop8,
                        Styles.textAlignCenter,
                      ]}
                    >
                      {selectedBadge.description}
                    </Text>
                  </View>
                )}

                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={_closeBadgeModal}
                  style={[
                    Styles.marginTop24,
                    Styles.backgroundColorsDarkPrimary,
                    Styles.borderRadius24,
                    Styles.height48,
                    Styles.center,
                    { width: '100%' },
                  ]}
                >
                  <Text style={[Styles.rubikSemibold, Styles.fontSize14, Styles.colorPureWhite]}>
                    Ok
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default LeaderBoard;
