/* File : portfolio-invested.tsx
 * Description : portfolio invested component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ImageBackground } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Icon } from '../../../Navigator/router';
import Images from '../../../Assets/Images';
import { PrimaryButton } from '../Buttons';

// Define the type of data object
type portfolioInvestedProps = {
  data: any;
  selected_filter?: (id: number) => void;
  onPress?: (ar: number) => void;
};

export default function portfolioInvested(props: portfolioInvestedProps): React.JSX.Element {
  // useState variable
  const [data, setData] = useState<any>(props.data);

  // initial set data
  useEffect(() => {
    setData(props.data);
    console.log('selected_filter:', props.selected_filter);
  }, [data]);

  //Function to handle the invest more
  const _handleInvestMore = (goal_type: string) => {
    props.onPressInvestmore(goal_type);
  };

  //Function to handle the withdraw more
  const _handleWithdraw = (goal_type: string) => {
    props.onPressWithdraw(goal_type);
  };

  //Function to handle the portfolio detail
  const _handlePortfolioDetail = (goal_type: string) => {
    props.onPressDetail(goal_type);
  };

  return (
    <View>
      <ImageBackground
        source={Images.blur_bg}
        imageStyle={[Styles.borderRadius16, { borderColor: '#FFFFFF', borderWidth: 2 }]}
      >
        <View
          style={[
            Styles.rowCenter,
            Styles.spaceBetween,
            Styles.borderWidth2,
            Styles.borderColorWhite,
            Styles.backgroundColorWhiteOpacity50,
            Styles.marginTop8,
            Styles.padding12,
            Styles.borderRadius12,
            Styles.marginHorizontal8,
          ]}
        >
          <View style={[Styles.rowCenter]}>
            <Image
              source={data?.image}
              resizeMode={'contain'}
              style={[Styles.heightWidth24, Styles.marginRight8]}
            />

            <View style={[Styles.width160]}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.rubikMedium,
                  Styles.colorCynder,
                ]}
              >
                {' '}
                {data.name}
              </Text>
            </View>
          </View>
          <View style={[Styles.rowCenter]}>
            {data.other && (
              <View
                style={[
                  Styles.paddingVertical4,
                  Styles.paddingHorizontal8,
                  Styles.marginRight4,
                  data.other == 'SIP'
                    ? Styles.backgroundColorPrimaryOpacity30
                    : Styles.backgroundColorMagnolia,
                  Styles.borderRadius16,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight12,
                    Styles.rubikRegular,
                    data.other == 'SIP' ? Styles.colorPrimary : Styles.colorViolet,
                  ]}
                >
                  {data.other}
                </Text>
              </View>
            )}
            <TouchableOpacity
              activeOpacity={CONSTANTS.activeOpacity}
              onPress={() => _handlePortfolioDetail(data.goal_type)}
            >
              <Icon
                name={'arrow-left'}
                size={CONSTANTS.Width16}
                color={COLORS.PRIMARY_COLOR}
                style={[Styles.transForm180]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={[
            Styles.marginHorizontal8,
            Styles.paddingTop14,
            Styles.rowCenter,
            Styles.marginBottom12,
            Styles.flexOne,
          ]}
        >
          <View style={[Styles.marginRight24]}>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorIronSideGrey,
              ]}
            >
              Invested
            </Text>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikMedium,
                Styles.colorCynder,
              ]}
            >
              {data.invested}
            </Text>
          </View>

          <View style={[Styles.marginRight24]}>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorIronSideGrey,
              ]}
            >
              Current
            </Text>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikMedium,
                Styles.colorCynder,
              ]}
            >
              {data.current}
            </Text>
          </View>

          <View style={[Styles.marginRight24, Styles.flexOne]}>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.rubikRegular,
                Styles.colorIronSideGrey,
              ]}
            >
              {props.selected_filter == 1
                ? 'Absolute Returns'
                : props.selected_filter == 2
                ? 'XIRR'
                : '1 Day change'}
            </Text>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.rubikMedium,
                Styles.colorSeaGreen,
              ]}
            >
              {props.selected_filter == 1
                ? data.absolute_returns
                : props.selected_filter == 2
                ? data.xirr
                : data.one_day_change}
            </Text>
          </View>
        </View>
        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>
          <PrimaryButton
            disabled={false}
            is_both={true}
            height_32={true}
            onPressSec={() => _handleWithdraw()}
            onPress={() => _handleInvestMore()}
            secLabel={'Withdraw'}
            primaryLabel={'Invest more'}
          />
        </View>
      </ImageBackground>
    </View>
  );
}

export default portfolioInvested;
