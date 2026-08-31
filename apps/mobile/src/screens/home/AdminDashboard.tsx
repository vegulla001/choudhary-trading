import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { TabParamList, User } from '../../utils/Types';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';

type AdminDashboardProps = BottomTabScreenProps<TabParamList, 'Home'>;

interface StatProps {
  label: string;
  value: string;
}

interface ProductProps {
  name: string;
  price: string;
  stock: string;
}

interface PartnerProps {
  name: string;
  type: string;
}

interface ActivityProps {
  title: string;
  time: string;
}

interface CardProps {
  title: string;
  action?: string;
  children: React.ReactNode;
}

interface ActionButtonProps {
  title: string;
  icon: string;
}

const AdminDashboard = ({ route }: AdminDashboardProps) => {

  const {user} = route.params

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>

          {/* Header */}

          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>
                Admin
              </Text>

              <Text style={styles.hello}>
                Hi, {user.firstName + user.lastName}
              </Text>
            </View>

            <View style={styles.notification}>
              <Text>♧</Text>
            </View>
          </View>

          {/* Tabs */}

          <View style={styles.tabs}>
            <View style={[styles.tab, styles.activeTab]}>
              <Text style={styles.activeTabText}>
                Admin
              </Text>
            </View>

            <View style={styles.tab}>
              <Text style={styles.tabText}>
                Supplier
              </Text>
            </View>

            <View style={styles.tab}>
              <Text style={styles.tabText}>
                Agent
              </Text>
            </View>

            <View style={styles.tab}>
              <Text style={styles.tabText}>
                P&L
              </Text>
            </View>
          </View>

          {/* Balance */}

          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>
              TOTAL TRADING BALANCE
            </Text>

            <Text style={styles.currency}>
              ₹
            </Text>

            <Text style={styles.balance}>
              4,82,90,450.00
            </Text>

            <View style={styles.statsRow}>
              <Stat
                label="Monthly Volume"
                value="12.4K Tons"
              />

              <Stat
                label="Active Orders"
                value="142"
              />
            </View>

            <View style={styles.statsRow}>
              <Stat
                label="Open Receivables"
                value="₹ 82.5L"
              />

              <Stat
                label="Growth"
                value="+8.2%"
              />
            </View>
          </View>

          {/* Quick Actions */}

          <Card title="Quick Actions">

            <ActionButton
              title="Generate Bill"
              icon="▣"
            />

            <ActionButton
              title="Modify Bill"
              icon="☷"
            />

            <View style={styles.systemStatus}>
              <Text style={styles.systemText}>
                System status:{' '}
                <Text style={styles.operational}>
                  Operational.
                </Text>{' '}
                All trading nodes are currently synchronized.
              </Text>
            </View>

          </Card>

          {/* Product Directory */}

          <Card
            title="Product Directory"
            action="+ Add Product">

            <Product
              name="Premium Basmati XXL"
              price="₹ 2,400"
              stock="450 Units"
            />

            <Product
              name="Sona Masoori Gold"
              price="₹ 1,850"
              stock="1,200 Units"
            />

            <Text style={styles.viewAll}>
              View Entire Inventory
            </Text>

          </Card>

          {/* Partner Directory */}

          <Card
            title="Partner Directory"
            action="View All">

            <Partner
              name="Rajesh G. Mills"
              type="GOLD TIER SUPPLIER"
            />

            <Partner
              name="Ananya Exports"
              type="LOGISTICS PARTNER"
            />

            <Partner
              name="Elite Grain Solutions"
              type="QUALITY INSPECTOR"
            />

          </Card>

          {/* Activity */}

          <Card
            title="Recent Activity"
            action="HISTORY LOG">

            <Activity
              title="Bill Generated - #INV-2023-0842"
              time="14 mins ago"
            />

            <Activity
              title="Payment Received"
              time="2 hours ago"
            />

            <Activity
              title="New Supplier Onboarded"
              time="5 hours ago"
            />

          </Card>

        </ScrollView>

        <BottomNavigation />

      </View>
    </SafeAreaView>
  );
};

/* ========================================================= */
/* Components                                                */
/* ========================================================= */

const Stat: React.FC<StatProps> = ({label, value}) => (
  <View style={styles.stat}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue}>{value}</Text>
  </View>
);

const Card: React.FC<CardProps> = ({
  title,
  action,
  children,
}) => (
  <View style={styles.card}>

    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>
        {title}
      </Text>

      {action && (
        <Text style={styles.cardAction}>
          {action}
        </Text>
      )}
    </View>

    {children}

  </View>
);

const ActionButton: React.FC<ActionButtonProps> = ({
  title,
  icon,
}) => (
  <Pressable style={styles.actionButton}>

    <View style={styles.actionIcon}>
      <Text>{icon}</Text>
    </View>

    <Text style={styles.actionText}>
      {title}
    </Text>

    <Text style={styles.actionArrow}>
      →
    </Text>

  </Pressable>
);

const Product: React.FC<ProductProps> = ({
  name,
  price,
  stock,
}) => (
  <View style={styles.product}>

    <View style={styles.productImage}>
      <Text>🍚</Text>
    </View>

    <View style={styles.productInfo}>
      <Text style={styles.productName}>
        {name}
      </Text>

      <Text style={styles.productStock}>
        Stock: {stock}
      </Text>
    </View>

    <View>
      <Text style={styles.productPrice}>
        {price}
      </Text>

      <Text style={styles.perUnit}>
        per quinta
      </Text>
    </View>

  </View>
);

const Partner: React.FC<PartnerProps> = ({
  name,
  type,
}) => (
  <View style={styles.partner}>

    <View style={styles.avatar}>
      <Text>👤</Text>
    </View>

    <View style={styles.partnerInfo}>
      <Text style={styles.partnerName}>
        {name}
      </Text>

      <Text style={styles.partnerType}>
        {type}
      </Text>
    </View>

    <Text style={styles.partnerStatus}>
      ◉
    </Text>

  </View>
);

const Activity: React.FC<ActivityProps> = ({
  title,
  time,
}) => (
  <View style={styles.activity}>

    <View style={styles.activityIcon}>
      <Text>✓</Text>
    </View>

    <View style={styles.activityInfo}>
      <Text style={styles.activityTitle}>
        {title}
      </Text>

      <Text style={styles.activityDescription}>
        System activity completed successfully.
      </Text>
    </View>

    <Text style={styles.activityTime}>
      {time}
    </Text>

  </View>
);

const BottomNavigation: React.FC = () => (
  <View style={styles.bottomNav}>

    <View style={styles.navItem}>
      <Text>▦</Text>
      <Text style={styles.navActive}>
        Dashboard
      </Text>
    </View>

    <View style={styles.navItem}>
      <Text>▤</Text>
      <Text style={styles.navText}>
        Bill
      </Text>
    </View>

    <View style={styles.navItem}>
      <Text>♙</Text>
      <Text style={styles.navText}>
        Partner
      </Text>
    </View>

  </View>
);

/* ========================================================= */
/* Styles                                                    */
/* ========================================================= */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f9f8',
  },

  container: {
    flex: 1,
  },

  content: {
    padding: 18,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  greeting: {
    fontSize: 10,
    color: '#6e7875',
  },

  hello: {
    fontSize: 15,
    color: '#005c4b',
    fontWeight: '700',
    marginTop: 2,
  },

  notification: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#e6f5ef',
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#edf1ef',
    borderRadius: 7,
    marginTop: 12,
    marginBottom: 18,
  },

  tab: {
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  activeTab: {
    backgroundColor: '#fff',
    borderRadius: 7,
  },

  activeTabText: {
    fontSize: 8,
    color: '#005d4b',
    fontWeight: '700',
  },

  tabText: {
    fontSize: 8,
    color: '#5e6965',
  },

  balanceCard: {
    backgroundColor: '#00604d',
    borderRadius: 10,
    padding: 17,
    marginBottom: 14,
  },

  balanceLabel: {
    fontSize: 8,
    letterSpacing: 1,
    color: '#9ac5b9',
  },

  currency: {
    fontSize: 20,
    color: '#fff',
    marginTop: 3,
  },

  balance: {
    fontSize: 25,
    fontWeight: '700',
    color: '#fff',
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 14,
  },

  stat: {
    flex: 1,
  },

  statLabel: {
    fontSize: 7,
    color: '#8dbdb1',
  },

  statValue: {
    fontSize: 9,
    color: '#fff',
    marginTop: 3,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 9,
    padding: 13,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 11,
  },

  cardTitle: {
    fontSize: 11,
    color: '#26302e',
    fontWeight: '600',
  },

  cardAction: {
    fontSize: 7,
    color: '#00634f',
  },

  actionButton: {
    height: 39,
    backgroundColor: '#f7f9f8',
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    marginBottom: 7,
  },

  actionIcon: {
    width: 24,
    height: 24,
    borderRadius: 5,
    backgroundColor: '#e0f6ed',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionText: {
    fontSize: 9,
    color: '#303836',
    marginLeft: 9,
  },

  actionArrow: {
    marginLeft: 'auto',
    color: '#89918f',
  },

  systemStatus: {
    backgroundColor: '#edf2f1',
    borderRadius: 6,
    padding: 9,
  },

  systemText: {
    fontSize: 7,
    lineHeight: 11,
    color: '#6c7773',
  },

  operational: {
    color: '#008466',
    fontWeight: '700',
  },

  product: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f8f7',
    borderRadius: 6,
    padding: 7,
    marginBottom: 6,
  },

  productImage: {
    width: 35,
    height: 35,
    borderRadius: 5,
    backgroundColor: '#e9e3d5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  productInfo: {
    flex: 1,
    marginLeft: 8,
  },

  productName: {
    fontSize: 8,
    fontWeight: '600',
    color: '#303735',
  },

  productStock: {
    fontSize: 7,
    color: '#7a8480',
    marginTop: 2,
  },

  productPrice: {
    fontSize: 8,
    color: '#00634f',
    fontWeight: '700',
  },

  perUnit: {
    fontSize: 6,
    color: '#7c8582',
  },

  viewAll: {
    textAlign: 'center',
    color: '#00634f',
    fontSize: 7,
    fontWeight: '600',
    marginTop: 5,
  },

  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e9efed',
    alignItems: 'center',
    justifyContent: 'center',
  },

  partner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eef1f0',
  },

  partnerInfo: {
    flex: 1,
    marginLeft: 8,
  },

  partnerName: {
    fontSize: 8,
    fontWeight: '600',
    color: '#303735',
  },

  partnerType: {
    fontSize: 6,
    color: '#707a76',
    marginTop: 2,
  },

  partnerStatus: {
    color: '#00a57f',
    fontSize: 11,
  },

  activity: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },

  activityIcon: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: '#e3f6ee',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activityInfo: {
    flex: 1,
    marginLeft: 8,
  },

  activityTitle: {
    fontSize: 8,
    fontWeight: '600',
    color: '#303735',
  },

  activityDescription: {
    fontSize: 6,
    color: '#7a8480',
    marginTop: 2,
  },

  activityTime: {
    fontSize: 6,
    color: '#7a8480',
  },

  bottomNav: {
    height: 57,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#edf0ef',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  navItem: {
    alignItems: 'center',
  },

  navActive: {
    color: '#00634f',
    fontSize: 7,
    marginTop: 3,
    fontWeight: '600',
  },

  navText: {
    color: '#7b8581',
    fontSize: 7,
    marginTop: 3,
  },
});

export default AdminDashboard;