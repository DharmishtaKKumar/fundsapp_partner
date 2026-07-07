/*
 *   File :fund-filters.jsx
 *   Author URI : https://evoqins.com
 *   Description : fund filters modal
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity, FlatList } from 'react-native';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

import { BlurView } from '@sbaiahmed1/react-native-blur';
import { PrimaryButton } from '../Buttons';
import Icon from '../../../Assets/icon';
import { SearchInput } from '../TextInputs';

interface SubFilter {
  id: number;
  name: string;
}

interface FilterOption {
  id: number;
  name: string;
  equity_types?: SubFilter[];
  types?: SubFilter[];
}

type FilterGroup = {
  id: number;
  key: keyof SelectedFilters; // 👈 added
  title: string;
  filters: FilterOption[];
};
type CategoryFilter = {
  name: string;
  types: number[];
};

type SelectedFilters = {
  sort_by: number | null;
  categories: CategoryFilter[];
  risk: number[];
  amc: number[];
};

type FundFiltersProps = {
  show: boolean;
  filters: FilterGroup[];
  onClose: () => void;
  onSubmit: (selectedFilters: SelectedFilters) => void;
};

const FundFiltersModal: React.FC<FundFiltersProps> = (props: FundFiltersProps) => {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>(
    props.filters?.[0] ?? { id: 0, title: '', filterType: '', filters: [] },
  );

  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    sort_by: null,
    categories: [],
    risk: [],
    amc: [],
  });
  const [filteredList, setFilteredList] = useState<any[]>([]);

  useEffect(() => {
    if (props.selectedFilters) {
      setSelectedFilters(props.selectedFilters);
    } else {
      setSelectedFilters({
        sort_by: null,
        categories: [],
        risk: [],
        amc: [],
      });
    }
  }, [props.selectedFilters, props.show]);

  useEffect(() => {
    setFilteredList(activeGroup?.filters || []);
  }, [activeGroup]);

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  //Function to clear all the filters
  const _handleClearAll = () => {
    // setSelectedFilters({
    //   sort_by: null,
    //   categories: null,
    //   risk: null,
    //   amc: null,
    // });
    setSelectedFilters({
      sort_by: null,
      categories: [],
      risk: [],
      amc: [],
    });
  };

  // Function - handle search
  const _handleSearch = (text: string) => {
    if (!text.trim()) {
      setFilteredList(activeGroup?.filters || []);
      return;
    }
    const filtered = (activeGroup?.filters || []).filter((item: any) => {
      const label = typeof item.name === 'string' ? item.name : item?.name?.label || '';
      return label.toLowerCase().includes(text.toLowerCase());
    });
    setFilteredList(filtered);
  };

  //Function to handle the selected filters
  const _handleSelectedFilter = (item: FilterOption, group: FilterGroup) => {
    if (group.key === 'sort_by') {
      setSelectedFilters((prev) => ({
        ...prev,
        sort_by: item.id,
      }));
    }

    if (group.key === 'risk' || group.key === 'amc') {
      setSelectedFilters((prev) => {
        const existing = prev[group.key];
        const alreadySelected = existing.includes(item.id);

        return {
          ...prev,
          [group.key]: alreadySelected
            ? existing.filter((i) => i !== item.id)
            : [...existing, item.id],
        };
      });
    }

    if (group.key === 'categories') {
      setSelectedFilters((prev) => {
        const exists = prev.categories.find((c) => c.name === item.name);

        if (exists) {
          return {
            ...prev,
            categories: prev.categories.filter((c) => c.name !== item.name),
          };
        }

        return {
          ...prev,
          categories: [...prev.categories, { name: item.name, types: [] }],
        };
      });
    }
  };

  const _handleSubFilter = (parent: FilterOption, subId: number) => {
    setSelectedFilters((prev) => {
      const categories = [...prev.categories];
      const index = categories.findIndex((c) => c.name === parent.name);

      if (index === -1) return prev;

      const types = categories[index].types;
      const exists = types.includes(subId);

      categories[index] = {
        ...categories[index],
        types: exists ? types.filter((id) => id !== subId) : [...types, subId],
      };

      return { ...prev, categories };
    });
  };

  //Function to handle the primary button
  const _handlePrimaryButton = () => {
    console.log('applied filters:', JSON.stringify(selectedFilters));
    props.onSubmit(selectedFilters);
    props.onClose?.();
  };

  const renderSubFilters = (item: FilterOption) => {
    const subItems: SubFilter[] = item.types || [];

    if (!subItems.length) return null;

    return (
      <View style={[Styles.marginLeft40]}>
        {subItems.map((sub) => {
          const category = selectedFilters.categories.find((c) => c.name === item.name);
          const isSelected = category?.types.includes(sub.id);
          return (
            <TouchableOpacity
              key={sub.id}
              activeOpacity={CONSTANTS.activeOpacity}
              style={[Styles.rowCenter, Styles.paddingVertical8]}
              onPress={() => _handleSubFilter(item, sub.id)}
            >
              <Icon
                name={isSelected ? 'selected-square-2' : 'unselect-square'}
                size={CONSTANTS.Width20}
                color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                style={[Styles.marginRight4]}
              />
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight24,
                  Styles.rubikRegular,
                  isSelected ? Styles.colorPrimary : Styles.colorCynder,
                ]}
              >
                {sub.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <Modal
      statusBarTranslucent
      animationType="slide"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
        <BlurView
          style={[Styles.positionAbsolute]}
          blurType="light" // "light" | "dark" | "xlight"
          blurAmount={1} // 👈 make this higher (10–25) for visible blur
          reducedTransparencyFallbackColor="white"
        />
        <View
          style={[
            Styles.fullWidth,
            Styles.borderTopLeftRadius32,
            Styles.borderTopRightRadius32,
            Styles.backgroundColorWhiteSmokeOpacity80,
            Styles.maxHeight70,
            Styles.paddingHorizontal16,
            // Styles.justifyFlexEnd,
          ]}
        >
          <View style={[Styles.paddingTop16]}>
            <View
              style={[
                Styles.alignSelfCenter,
                Styles.height1,
                Styles.backgroundColorLightishSilver,
                Styles.Width72,
                Styles.marginBottom8,
              ]}
            />
            <View style={[Styles.rowSpaceCenter]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.rubikMedium,
                  Styles.colorCynder,
                ]}
              >
                Filters
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleClearAll()}
              >
                <Text
                  style={[
                    Styles.rubikRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorPrimary,
                    Styles.dottedUnderlinePrimary,
                  ]}
                >
                  Clear All
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                Styles.height1,
                Styles.backgroundColorLightSilver,
                Styles.marginTop16,
                Styles.marginHorizontalMinus16,
              ]}
            />
            <View style={[Styles.rowCenter]}>
              <View
                style={[
                  Styles.width132,
                  Styles.marginLeftMinus16,
                  Styles.borderRightWidth1,
                  Styles.borderColorLightishSilver,
                ]}
              >
                <FlatList
                  data={props.filters}
                  extraData={activeGroup}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => {
                    const isActive = item.id === activeGroup.id;
                    return (
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity}
                        style={[
                          Styles.paddingHorizontal16,
                          Styles.paddingVertical16,
                          isActive && Styles.backgroundColorPrimaryOpacity30,
                        ]}
                        onPress={() => setActiveGroup(item)}
                      >
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight24,
                            Styles.rubikRegular,
                            isActive ? Styles.colorPrimary : Styles.colorCynder,
                          ]}
                        >
                          {item.title}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
              <View style={[Styles.width220]}>
                {activeGroup.title == 'AMC' && (
                  <View
                    style={[
                      Styles.marginBottom12,
                      Styles.marginTop16,
                      Styles.height40,
                      Styles.alignSelfCenter,
                    ]}
                  >
                    <SearchInput
                      placeholder={'Search Here'}
                      placeholderTextColor={'#B5B5B7'}
                      type={2}
                      editable={true}
                      autoFocus={false}
                      onPressItem={_handleSearch}
                    />
                  </View>
                )}
                <FlatList
                  data={activeGroup.key != 'amc' ? activeGroup.filters : filteredList}
                  extraData={selectedFilters}
                  showsVerticalScrollIndicator={false}
                  bounces={false}
                  overScrollMode="never"
                  keyboardShouldPersistTaps="always"
                  keyExtractor={(item) => item.id.toString()}
                  contentContainerStyle={[
                    activeGroup.filters?.length > 8 && Styles.paddingBottom220,
                  ]}
                  renderItem={({ item, index }) => {
                    const isSelected =
                      activeGroup.key === 'categories'
                        ? selectedFilters.categories?.some((c) => c.name === item.name)
                        : activeGroup.key === 'sort_by'
                        ? selectedFilters.sort_by === item.id
                        : selectedFilters[activeGroup.key]?.includes(item.id);
                    const isFirstItem = index === 0;
                    console.log('item,', item);
                    return (
                      <View>
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          style={[
                            Styles.paddingHorizontal16,
                            Styles.paddingVertical16,
                            Styles.rowCenter,
                            Styles.spaceBetween,
                            !isFirstItem && Styles.borderTopWidth1,
                            !isFirstItem && Styles.borderColorLightishSilver,
                          ]}
                          // onPress={() => setSelectedFilter(item, activeGroup)}
                          onPress={() => _handleSelectedFilter(item, activeGroup)}
                        >
                          <View style={[Styles.rowCenter]}>
                            {activeGroup.filterType == 'radio' ? (
                              <Icon
                                name={isSelected ? 'selected-circle' : 'unselected-radio'}
                                size={CONSTANTS.Width20}
                                color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                                style={[Styles.marginRight4]}
                              />
                            ) : (
                              <Icon
                                name={isSelected ? 'selected-square-2' : 'unselect-square'}
                                size={CONSTANTS.Width20}
                                color={isSelected ? COLORS.PRIMARY_COLOR : COLORS.BLACK}
                                style={[Styles.marginRight4]}
                              />
                            )}
                            <Text
                              style={[
                                Styles.fontSize14,
                                Styles.lineHeight24,
                                Styles.rubikRegular,
                                Styles.colorCynder,
                              ]}
                            >
                              {item.name}
                            </Text>
                          </View>

                          <View style={[]}>
                            {activeGroup.title == 'Categories' && (
                              <Icon
                                name={'arrow'}
                                size={CONSTANTS.Width12}
                                color={COLORS.BLACK}
                                style={[
                                  Styles.marginLeft4,
                                  isSelected && renderSubFilters(item) && Styles.transForm180,
                                ]}
                              />
                            )}
                          </View>
                        </TouchableOpacity>
                        {/* Show SubFilters if exist and selected */}
                        {isSelected && renderSubFilters(item)}
                      </View>
                    );
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={[Styles.padding16, Styles.backgroundColorPureWhite]}>
        <PrimaryButton
          disabled={false}
          is_both={false}
          onPress={() => _handlePrimaryButton()}
          label={'Apply'}
        />
      </View>
    </Modal>
  );
};

export default FundFiltersModal;
