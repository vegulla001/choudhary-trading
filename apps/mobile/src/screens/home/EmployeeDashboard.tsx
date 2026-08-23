import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { User } from '../../utils/Types';

interface EmployeeDashboardProps {
  user: User;
}

interface MetricCardProps {
  title: string;
  value: string;
  icon: string;
  growth: string;
}

interface PartnerProps {
  name: string;
  role: string;
}

interface ActivityProps {
  title: string;
  description: string;
  time: string;
}

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({
  user,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>

          {/* Header */}

          <View style={styles.header}>

            <View>
              <Text style={styles.role}>
                Employee
              </Text>

              <Text style={styles.greeting}>
                Hi, {user.firstName + " " + user.lastName}
              </Text>
            </View>

            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.firstName?.charAt(0).toUpperCase()}
              </Text>
            </View>

          </View>

          {/* Command */}

          <View style={styles.commandBar}>

            <View style={styles.commandIcon}>
              <Text style={styles.commandIconText}>
                ⌁
              </Text>
            </View>

            <Text style={styles.commandTitle}>
              Supply Chain Command
            </Text>

            <Text style={styles.menu}>
              ☰
            </Text>

          </View>

          {/* Shipment Metric */}

          <MetricCard
            title="Shipments Dispatched"
            value="1,284"
            icon="▣"
            growth="+12.5% from last month"
          />

          {/* Partner Metric */}

          <MetricCard
            title="Active Partners"
            value="142"
            icon="◇"
            growth="Verified supply chain network"
          />

          {/* Confidential */}

          <View style={styles.confidentialCard}>

            <Text style={styles.eye}>
              ◉
            </Text>

            <Text style={styles.confidentialTitle}>
              Confidential Balance
            </Text>

            <Text style={styles.confidentialDescription}>
              Access restricted to authorized personnel
            </Text>

          </View>

          {/* Quick Actions */}

          <Text style={styles.sectionTitle}>
            Quick Actions
          </Text>

          <QuickAction
            title="Generate Bill"
            icon="▣"
          />

          <QuickAction
            title="Modify Bill"
            icon="□"
          />

          <Pressable style={styles.addProductButton}>

            <View style={styles.addIcon}>
              <Text>+</Text>
            </View>

            <Text style={styles.addProductText}>
              Add Product
            </Text>

          </Pressable>

          {/* Partner Directory */}

          <View style={styles.partnerCard}>

            <View style={styles.cardHeader}>

              <Text style={styles.cardTitle}>
                Partner Directory
              </Text>

              <Text style={styles.viewAll}>
                View All
              </Text>

            </View>

            <Partner
              name="Rajesh G. Mills"
              role="GOLD TIER SUPPLIER"
            />

            <Partner
              name="Ananya Exports"
              role="LOGISTICS PARTNER"
            />

            <Partner
              name="Elite Grain Solutions"
              role="QUALITY INSPECTOR"
            />

          </View>

          {/* Recent Activity */}

          <View style={styles.activityCard}>

            <Text style={styles.activityHeader}>
              Recent Activity
            </Text>

            <Activity
              title="Order #8842 Dispatched"
              description="20 tons of Basmati Rice routed to Mumbai Port."
              time="14 MINS AGO"
            />

            <Activity
              title="New Partner: Shiv Trading Co."
              description="Onboarding complete. KYC documents verified."
              time="2 HOURS AGO"
            />

            <Activity
              title="Tax Invoice Generated"
              description="Invoice INV-2024-051 sent to Rajesh G. Mills."
              time="5 HOURS AGO"
            />

          </View>

          {/* System Status */}

          <View style={styles.systemCard}>

            <Text style={styles.systemDot}>
              ●
            </Text>

            <Text style={styles.systemText}>
              Supply Chain Systems: Operational
            </Text>

          </View>

        </ScrollView>

        <BottomNavigation />

      </View>
    </SafeAreaView>
  );
};

/* ========================================================= */
/* Components                                                */
/* ========================================================= */

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon,
  growth,
}) => (
  <View style={styles.metricCard}>

    <View style={styles.metricHeader}>

      <Text style={styles.metricTitle}>
        {title}
      </Text>

      <View style={styles.metricIcon}>
        <Text>{icon}</Text>
      </View>

    </View>

    <Text style={styles.metricValue}>
      {value}
    </Text>

    <Text style={styles.metricGrowth}>
      ◉ {growth}
    </Text>

  </View>
);

const QuickAction: React.FC<{
  title: string;
  icon: string;
}> = ({title, icon}) => (
  <Pressable style={styles.quickAction}>

    <View style={styles.quickIcon}>
      <Text>{icon}</Text>
    </View>

    <Text style={styles.quickText}>
      {title}
    </Text>

  </Pressable>
);

const Partner: React.FC<PartnerProps> = ({
  name,
  role,
}) => (
  <View style={styles.partner}>

    <View style={styles.partnerAvatar}>
      <Text>👤</Text>
    </View>

    <View style={styles.partnerInfo}>

      <Text style={styles.partnerName}>
        {name}
      </Text>

      <Text style={styles.partnerRole}>
        {role}
      </Text>

    </View>

    <Text style={styles.partnerStatus}>
      ◉
    </Text>

  </View>
);

const Activity: React.FC<ActivityProps> = ({
  title,
  description,
  time,
}) => (
  <View style={styles.activity}>

    <View style={styles.activityIcon}>
      <Text>✓</Text>
    </View>

    <View style={styles.activityBody}>

      <Text style={styles.activityTitle}>
        {title}
      </Text>

      <Text style={styles.activityDescription}>
        {description}
      </Text>

      <Text style={styles.activityTime}>
        {time}
      </Text>

    </View>

  </View>
);

const BottomNavigation: React.FC = () => (
  <View style={styles.bottomNav}>

    <View style={styles.navItem}>
      <Text style={styles.navIcon}>
        ▦
      </Text>

      <Text style={styles.activeNav}>
        Dashboard
      </Text>
    </View>

    <View style={styles.navItem}>
      <Text style={styles.navIcon}>
        ▤
      </Text>

      <Text style={styles.navText}>
        Bill
      </Text>
    </View>

    <View style={styles.navItem}>
      <Text style={styles.navIcon}>
        ♙
      </Text>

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
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  role: {
    fontSize: 9,
    color: '#7a8480',
  },

  greeting: {
    fontSize: 15,
    color: '#005d4b',
    fontWeight: '700',
    marginTop: 2,
  },

  avatar: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#e2f4ed',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 9,
    color: '#00634f',
    fontWeight: '700',
  },

  commandBar: {
    height: 42,
    backgroundColor: '#e5f6ef',
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 14,
  },

  commandIcon: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#377a77',
    justifyContent: 'center',
    alignItems: 'center',
  },

  commandIconText: {
    color: '#fff',
    fontSize: 12,
  },

  commandTitle: {
    fontSize: 9,
    color: '#005d4b',
    fontWeight: '700',
    marginLeft: 8,
  },

  menu: {
    marginLeft: 'auto',
    color: '#00634f',
    fontSize: 14,
  },

  metricCard: {
    backgroundColor: '#fff',
    borderRadius: 9,
    padding: 16,
    marginBottom: 14,
  },

  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  metricTitle: {
    fontSize: 8,
    color: '#596360',
  },

  metricIcon: {
    width: 25,
    height: 25,
    borderRadius: 7,
    backgroundColor: '#e6f8f0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  metricValue: {
    fontSize: 22,
    color: '#005d4b',
    fontWeight: '700',
    marginTop: 3,
  },

  metricGrowth: {
    fontSize: 6,
    color: '#008367',
    marginTop: 14,
  },

  confidentialCard: {
    height: 83,
    borderRadius: 8,
    backgroundColor: '#075c4b',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 23,
  },

  eye: {
    color: '#d4c423',
    fontSize: 17,
  },

  confidentialTitle: {
    color: '#d0e2dc',
    fontSize: 8,
    marginTop: 3,
  },

  confidentialDescription: {
    color: '#7da89d',
    fontSize: 6,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 11,
    color: '#29312f',
    fontWeight: '600',
    marginBottom: 10,
  },

  quickAction: {
    height: 49,
    borderRadius: 7,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 8,
  },

  quickIcon: {
    width: 25,
    height: 25,
    borderRadius: 5,
    backgroundColor: '#e7f5ef',
    justifyContent: 'center',
    alignItems: 'center',
  },

  quickText: {
    fontSize: 9,
    color: '#303735',
    marginLeft: 8,
  },

  addProductButton: {
    height: 49,
    borderRadius: 7,
    backgroundColor: '#00634f',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 20,
  },

  addIcon: {
    width: 25,
    height: 25,
    borderRadius: 5,
    backgroundColor: '#13866f',
    justifyContent: 'center',
    alignItems: 'center',
  },

  addProductText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '600',
    marginLeft: 8,
  },

  partnerCard: {
    backgroundColor: '#fff',
    borderRadius: 9,
    padding: 14,
    marginBottom: 16,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  cardTitle: {
    fontSize: 10,
    color: '#29312f',
    fontWeight: '600',
  },

  viewAll: {
    fontSize: 7,
    color: '#00634f',
  },

  partner: {
    height: 47,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eef1f0',
  },

  partnerAvatar: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#e8eeec',
    justifyContent: 'center',
    alignItems: 'center',
  },

  partnerInfo: {
    flex: 1,
    marginLeft: 8,
  },

  partnerName: {
    fontSize: 8,
    color: '#303735',
    fontWeight: '600',
  },

  partnerRole: {
    fontSize: 6,
    color: '#707b77',
    marginTop: 2,
  },

  partnerStatus: {
    color: '#00a57f',
    fontSize: 10,
  },

  activityCard: {
    backgroundColor: '#eef2f1',
    borderRadius: 9,
    padding: 14,
    marginBottom: 16,
  },

  activityHeader: {
    fontSize: 11,
    color: '#303735',
    fontWeight: '600',
    marginBottom: 12,
  },

  activity: {
    flexDirection: 'row',
    marginBottom: 13,
  },

  activityIcon: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#00634f',
    justifyContent: 'center',
    alignItems: 'center',
  },

  activityBody: {
    flex: 1,
    marginLeft: 8,
  },

  activityTitle: {
    fontSize: 8,
    color: '#303735',
    fontWeight: '600',
  },

  activityDescription: {
    fontSize: 6,
    lineHeight: 10,
    color: '#707b77',
    marginTop: 2,
  },

  activityTime: {
    fontSize: 5,
    color: '#008367',
    fontWeight: '600',
    marginTop: 3,
  },

  systemCard: {
    height: 40,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e8efec',
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  systemDot: {
    color: '#00a57f',
    fontSize: 8,
    marginRight: 5,
  },

  systemText: {
    color: '#71807a',
    fontSize: 7,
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

  navIcon: {
    fontSize: 12,
    color: '#7a8580',
  },

  activeNav: {
    fontSize: 7,
    color: '#00634f',
    fontWeight: '600',
    marginTop: 3,
  },

  navText: {
    fontSize: 7,
    color: '#7a8580',
    marginTop: 3,
  },
});

export default EmployeeDashboard;