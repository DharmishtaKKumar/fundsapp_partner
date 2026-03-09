/* File : client-card.tsx
 * Description : Client list card (name, status, segments, AUM, SIP, KYC)
 * Version : v1.0
 */

import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';

import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Icon } from '../../../Navigator/router';
import Images from '../../../Assets/Images';

export type ClientSegment = {
  label: string;
  dotColor: 'red' | 'green';
};

export type ClientCardData = {
  id: number;
  name: string;
  status: string;
  segments: ClientSegment[];
  aum: string;
  sipAmount: string;
  kycStatus: string;
};

type ClientCardProps = {
  data: ClientCardData;
  onPress?: (id: number) => void;
};

export default function ClientCard(props: ClientCardProps): React.JSX.Element {
  const { data, onPress } = props;

  return (
    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={() => onPress?.(data.id)}>
      <ImageBackground
        source={Images.blur_bg}
        style={[
          Styles.padding16,
          Styles.borderRadius32,
          Styles.overFlow,
          Styles.borderWidth4,
          Styles.borderColorWhite,
        ]}
      >
        {/* Top: user icon + name | status pill + arrow */}
        <ImageBackground
          source={Images.blur_bg}
          style={[
            Styles.padding12,
            Styles.borderRadius16,
            Styles.overFlow,
            Styles.borderWidth4,
            Styles.borderColorWhite,
            Styles.marginBottom8,
          ]}
        >
          <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.flexOne]}>
              <View
                style={[
                  Styles.heightWidth24,
                  Styles.borderRadius4,
                  Styles.backgroundColorWhiteOpacity10,
                  Styles.center,
                  { borderWidth: 1, borderColor: '#EEEEEE' },
                ]}
              >
                <Icon name="user-hexagon" size={CONSTANTS.Width12} color={COLORS.CYNDER} />
              </View>
              <Text
                style={[
                  Styles.rubikMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorCynder,
                  Styles.marginLeft12,
                ]}
                numberOfLines={1}
              >
                {data.name}
              </Text>
            </View>
            <View style={[Styles.rowCenter]}>
              <View
                style={[
                  Styles.paddingHorizontal12,
                  Styles.paddingVertical6,
                  Styles.borderRadius100,
                  Styles.backgroundColorLightLavendar_OPACITY30,
                ]}
              >
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    data.status === 'Inactive' ? Styles.colorInactiveRed : Styles.colorSeaGreen,
                  ]}
                >
                  {data.status}
                </Text>
              </View>
              <Icon
                name="arrow"
                size={CONSTANTS.Width16}
                color={COLORS.PRIMARY_COLOR}
                style={[Styles.marginLeft8, Styles.transForm270]}
              />
            </View>
          </View>

          {/* Segments: HNI (dot #F24418) · Retail (dot #18F28C) */}
          <View style={[Styles.row, Styles.marginTop8, Styles.alignItemsCenter]}>
            {data.segments.map((seg, i) => (
              <View
                key={i}
                style={[Styles.rowCenter, Styles.alignItemsCenter, i > 0 && Styles.marginLeft12]}
              >
                <View
                  style={[
                    Styles.heightWidth6,
                    Styles.borderRadius100,
                    {
                      backgroundColor: seg.dotColor === 'red' ? '#F24418' : '#18F28C',
                      alignSelf: 'center',
                    },
                  ]}
                />
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorIronSideGrey,
                    Styles.marginLeft4,
                  ]}
                >
                  {seg.label}
                </Text>
              </View>
            ))}
          </View>
        </ImageBackground>

        {/* AUM | SIP amount */}
        <View style={[Styles.row, Styles.marginTop16, Styles.spaceBetween]}>
          <View>
            <Text
              style={[
                Styles.rubikRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorIronSideGrey,
              ]}
            >
              AUM
            </Text>
            <Text
              style={[
                Styles.rubikMedium,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorCynder,
              ]}
            >
              {data.aum}
            </Text>
          </View>
          <View>
            <Text
              style={[
                Styles.rubikRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorIronSideGrey,
              ]}
            >
              SIP amount
            </Text>
            <Text
              style={[
                Styles.rubikMedium,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorCynder,
              ]}
            >
              {data.sipAmount}
            </Text>
          </View>
        </View>

        {/* KYC status */}
        <View style={[Styles.marginTop12]}>
          <Text
            style={[
              Styles.rubikRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorIronSideGrey,
            ]}
          >
            KYC status
          </Text>
          <Text
            style={[
              Styles.rubikMedium,
              Styles.fontSize12,
              Styles.lineHeight16,
              data.kycStatus === 'Pending' ? Styles.colorOrangeLight : Styles.colorSeaGreen,
            ]}
          >
            {data.kycStatus}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}
