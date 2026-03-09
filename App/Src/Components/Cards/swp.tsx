/* File : swp.tsx
 * Description : swp component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Icon } from '../../../Navigator/router';

// Define the type of data object
type swpProps = {
  data: any;
  active_type?: number;

  selected_filter?: (id: number) => void;
  onPress?: (ar: number) => void;
};

export default function SwpCard(props: swpProps): React.JSX.Element {
  // useState variable
  const [data, setData] = useState<any>(props.data);

  // initial set data
  useEffect(() => {
    setData(props.data);
  }, [props.data]);

  //Function to handle the portfolio detail
  const _handleSwpDetail = () => {
    props.onPressDetail();
  };

  //Function to handle the cancel button
  const _handleCancel = () => {
    props.onCancel();
  };

  return (
    <View
      style={[
        Styles.padding12,
        Styles.spaceBetween,
        Styles.borderWidth2,
        Styles.borderRadius12,
        Styles.borderColorWhite,
        Styles.backgroundColorWhiteOpacity70,
      ]}
    >
      <View style={[Styles.row]}>
        <Image
          source={data?.image}
          resizeMode={'contain'}
          style={[Styles.heightWidth24, Styles.marginRight8]}
        />
        <View>
          <View style={[Styles.rowCenter, Styles.spaceBetween]}>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikMedium,
                Styles.colorCynder,
                Styles.width236,
              ]}
            >
              {data.name}
            </Text>
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              onPress={() => _handleSwpDetail()}
            >
              <Icon
                name={'arrow-left'}
                size={CONSTANTS.Width16}
                color={COLORS.PRIMARY_COLOR}
                style={[Styles.transForm180, Styles.marginLeft18]}
              />
            </TouchableOpacity>
          </View>

          <View
            style={[
              Styles.paddingVertical2,
              data.title == 'active'
                ? [Styles.backgroundColorSeaGreen]
                : data.title == 'paused'
                ? [Styles.backgroundColorSunRay]
                : data.title == 'skipped'
                ? Styles.backgroundColorDarkishSilver
                : Styles.backgroundColorCedarRed,
              Styles.borderRadius24,
              Styles.paddingHorizontal8,
              Styles.flexOne,
              Styles.alignSelfFlexStart,
            ]}
          >
            <Text
              style={[
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.rubikSemibold,
                Styles.colorPureWhite,
                Styles.textAlignCenter,
              ]}
            >
              {data.title == 'active'
                ? ' ACTIVE'
                : data.title == 'paused'
                ? 'PAUSED'
                : data.title == 'skipped'
                ? 'SKIPPED'
                : 'CANCELLED'}
            </Text>
          </View>

          <View style={[Styles.marginTop8, Styles.flexOne, Styles.row]}>
            <View style={[Styles.flexOne]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorIronSideGrey,
                ]}
              >
                {data.title_one}
              </Text>
              <Text
                style={[
                  Styles.paddingTop6,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                ]}
              >
                {data.title_one_data}
              </Text>
            </View>

            <View style={[Styles.justifyFlexEnd]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikRegular,
                  Styles.colorIronSideGrey,
                ]}
              >
                {data.title_two}
                {/* {data.title == 'active'
                  ? 'No. of installments'
                  : data.title == 'paused'
                  ? 'Paused on'
                  : 'Cancelled on'} */}
              </Text>
              <Text
                style={[
                  Styles.paddingTop6,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubikRegular,
                  Styles.colorCynder,
                  Styles.alignSelfFlexEnd,
                ]}
              >
                {data.title_two_data}
              </Text>
            </View>
          </View>

          <View style={[Styles.marginTop8, Styles.flexOne, Styles.row]}>
            {data.title == 'pause' && (
              <View style={[Styles.flexOne]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.rubikRegular,
                    Styles.colorIronSideGrey,
                  ]}
                >
                  {data.title_three}
                </Text>
                <Text
                  style={[
                    Styles.paddingTop6,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.rubikRegular,
                    Styles.colorCynder,
                  ]}
                >
                  {data.title_three_data}
                </Text>
              </View>
            )}

            {props.active_type != 1 && (
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleCancel()}
                style={[
                  Styles.borderWidth2,
                  Styles.borderColorDarkPrimary,
                  Styles.borderRadius32,
                  Styles.marginTop12,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight12,
                    Styles.rubikMedium,
                    Styles.colorDarkPrimary,
                    Styles.alignSelfCenter,
                    Styles.paddingHorizontal8,
                    Styles.paddingVertical9,
                  ]}
                >
                  {data.title == 'active'
                    ? 'Cancel'
                    : data.title == 'skipped'
                    ? 'Undo Skip'
                    : 'Restart SWP'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

export default SwpCard;
