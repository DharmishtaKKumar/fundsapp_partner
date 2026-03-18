import React from 'react';
import { View, Text, StatusBar, ImageBackground, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { myEdges } from '../../../Helper/type-models';
import Images from '../../../Assets/Images';
import { HeaderTab } from '../../Components/Tabs';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

const ALL_BADGES = [
  {
    id: 1,
    title: 'AUM Builder',
    description: 'Crossed \u20B92 Cr in AUM',
    detailDescription: 'Build your AUM to \u20B92 Cr to unlock this badge.',
    color: '#FFF3E0',
    borderColor: '#FFB74D',
    iconColor: '#FF9800',
    unlocked: true,
    progress: 100,
    total: 2,
    current: 2,
    unit: 'Cr AUM',
  },
  {
    id: 2,
    title: 'SIP King',
    description: 'Achieved 150 active SIPs',
    detailDescription: 'Reach 150 active SIPs to earn this badge.',
    color: '#E3F2FD',
    borderColor: '#64B5F6',
    iconColor: '#1E88E5',
    unlocked: true,
    progress: 100,
    total: 150,
    current: 150,
    unit: 'Active SIPs',
  },
  {
    id: 3,
    title: 'Client Builder',
    description: 'Unlock at 50 clients',
    detailDescription: 'Grow your client base to 50 to unlock this badge.',
    color: '#F3E5F5',
    borderColor: '#CE93D8',
    iconColor: '#8E24AA',
    unlocked: false,
    progress: 68,
    total: 50,
    current: 34,
    unit: 'Clients',
  },
  {
    id: 4,
    title: 'Top Performer',
    description: 'Unlock when you reach Top 10% AUM',
    detailDescription: 'Be among the Top 10% AUM holders to earn this badge.',
    color: '#ECEFF1',
    borderColor: '#B0BEC5',
    iconColor: '#78909C',
    unlocked: false,
    progress: 0,
    total: null,
    current: null,
    unit: '',
  },
];

const BadgeInfo: React.FC = () => {
  const _renderBadgeCard = (item: any) => (
    <View
      key={item.id}
      style={[
        {
          backgroundColor: item.color,
          borderRadius: scaleWidth(16),
          borderWidth: 1,
          borderColor: item.borderColor,
          padding: scaleWidth(16),
          marginBottom: scaleWidth(16),
        },
      ]}
    >
      <View style={[Styles.rowCenter]}>
        <View
          style={[
            {
              width: scaleWidth(56),
              height: scaleWidth(56),
              borderRadius: scaleWidth(28),
              backgroundColor: item.unlocked ? item.iconColor : '#B0BEC5',
            },
            Styles.center,
          ]}
        >
          <Icon name={'star'} size={CONSTANTS.Width24} color={COLORS.PURE_WHITE} />
        </View>
        <View style={[Styles.marginLeft16, Styles.flexOne]}>
          <Text style={[Styles.rubikMedium, Styles.fontSize16, Styles.colorCynder]}>
            {item.title}
          </Text>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize12,
              { color: '#666666' },
              Styles.marginTop4,
            ]}
          >
            {item.detailDescription}
          </Text>
        </View>
        {item.unlocked && (
          <View
            style={[
              {
                backgroundColor: '#2E8E63',
                borderRadius: scaleWidth(12),
                paddingHorizontal: scaleWidth(10),
                paddingVertical: scaleWidth(4),
              },
            ]}
          >
            <Text style={[Styles.rubikRegular, Styles.fontSize10, Styles.colorPureWhite]}>
              Unlocked
            </Text>
          </View>
        )}
      </View>

      {item.current != null && (
        <View style={[Styles.marginTop12]}>
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom6]}>
            <Text style={[Styles.rubikRegular, Styles.fontSize12, { color: '#666666' }]}>
              Progress
            </Text>
            <Text style={[Styles.rubikMedium, Styles.fontSize12, Styles.colorCynder]}>
              {item.current} / {item.total} {item.unit}
            </Text>
          </View>
          <View
            style={[
              {
                height: scaleWidth(8),
                backgroundColor: 'rgba(255,255,255,0.6)',
                borderRadius: scaleWidth(4),
                width: '100%',
              },
            ]}
          >
            <View
              style={[
                {
                  height: scaleWidth(8),
                  backgroundColor: item.unlocked ? '#2E8E63' : COLORS.PRIMARY_COLOR,
                  borderRadius: scaleWidth(4),
                  width: `${item.progress}%`,
                },
              ]}
            />
          </View>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPureWhite]} edges={myEdges}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PURE_WHITE} />

      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.bg} style={[Styles.fullWidth, Styles.fullHeight]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            showsVerticalScrollIndicator={false}
            overScrollMode={'never'}
          >
            {/* Header */}
            <View style={[Styles.paddingTop20, Styles.paddingHorizontal16]}>
              <HeaderTab navigationEnabled={true} type={2} title={''} screen_name={'My Badges'} />
            </View>

            {/* Summary Stats */}
            <View
              style={[
                Styles.marginTop24,
                Styles.marginHorizontal16,
                Styles.row,
                { justifyContent: 'space-between' },
              ]}
            >
              <View
                style={[
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.43)',
                    borderColor: 'white',
                    borderWidth: 1,
                    width: '48%',
                  },
                  Styles.padding16,
                  Styles.borderRadius16,
                  Styles.alignItemsCenter,
                ]}
              >
                <Text style={[Styles.rubikBold, Styles.fontSize24, Styles.colorPrimary]}>
                  {ALL_BADGES.filter((b) => b.unlocked).length}
                </Text>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    { color: '#666666' },
                    Styles.marginTop4,
                  ]}
                >
                  Badges Earned
                </Text>
              </View>
              <View
                style={[
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.43)',
                    borderColor: 'white',
                    borderWidth: 1,
                    width: '48%',
                  },
                  Styles.padding16,
                  Styles.borderRadius16,
                  Styles.alignItemsCenter,
                ]}
              >
                <Text style={[Styles.rubikBold, Styles.fontSize24, { color: '#666666' }]}>
                  {ALL_BADGES.filter((b) => !b.unlocked).length}
                </Text>
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    { color: '#666666' },
                    Styles.marginTop4,
                  ]}
                >
                  In Progress
                </Text>
              </View>
            </View>

            {/* Earned Badges */}
            <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
              <Text
                style={[
                  Styles.rubikMedium,
                  Styles.fontSize16,
                  Styles.colorCynder,
                  Styles.marginBottom12,
                ]}
              >
                Earned Badges
              </Text>
              {ALL_BADGES.filter((b) => b.unlocked).map((badge) => _renderBadgeCard(badge))}
            </View>

            {/* In Progress Badges */}
            <View style={[Styles.marginTop8, Styles.paddingHorizontal16]}>
              <Text
                style={[
                  Styles.rubikMedium,
                  Styles.fontSize16,
                  Styles.colorCynder,
                  Styles.marginBottom12,
                ]}
              >
                In Progress
              </Text>
              {ALL_BADGES.filter((b) => !b.unlocked).map((badge) => _renderBadgeCard(badge))}
            </View>

            <View style={[Styles.paddingBottom32]} />
          </ScrollView>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default BadgeInfo;
