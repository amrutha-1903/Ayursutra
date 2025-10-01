import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { 
  Bell, 
  Clock, 
  Calendar, 
  Heart, 
  AlertTriangle, 
  Stethoscope,
  User,
  FileText,
  Activity,
  MessageSquare,
  Pill,
  TrendingUp,
  Users,
  CheckCircle
} from 'lucide-react';

type UserRole = 'admin' | 'doctor' | 'patient';

interface Notification {
  id: string;
  type: 'appointment' | 'therapy' | 'diet' | 'alert' | 'progress' | 'patient-update' | 'schedule' | 'prescription' | 'vitals' | 'consultation';
  title: string;
  message: string;
  time: string;
  read: boolean;
  priority: 'high' | 'medium' | 'low';
  actionRequired?: boolean;
}

interface NotificationCenterProps {
  userRole: UserRole;
}

const patientNotifications: Notification[] = [
  {
    id: 'p1',
    type: 'appointment',
    title: '🕐 Upcoming Shirodhara Session',
    message: 'Your relaxing Shirodhara therapy is scheduled for tomorrow at 10:00 AM. Please arrive 15 minutes early.',
    time: '2 hours ago',
    read: false,
    priority: 'high',
    actionRequired: true
  },
  {
    id: 'p2',
    type: 'diet',
    title: '🍵 Evening Herbal Tea Time',
    message: 'Time for your Triphala tea! This supports your Shodana phase. Check your personalized diet plan for preparation instructions.',
    time: '30 minutes ago',
    read: false,
    priority: 'medium'
  },
  {
    id: 'p3',
    type: 'therapy',
    title: '✅ Abhyanga Session Completed',
    message: 'Great job completing your oil massage session! Your progress has been updated. Next session: Udvartana (Herbal Scrub) tomorrow.',
    time: '4 hours ago',
    read: false,
    priority: 'low'
  },
  {
    id: 'p4',
    type: 'alert',
    title: '⚠️ Pre-therapy Guidelines',
    message: 'Important: Avoid heavy meals 2 hours before your Panchakarma session. Light, warm foods recommended.',
    time: '1 day ago',
    read: true,
    priority: 'high',
    actionRequired: true
  },
  {
    id: 'p5',
    type: 'progress',
    title: '📈 Weekly Progress Update',
    message: 'Amazing progress! Your overall therapy completion is now 72%. Your neck region shows significant improvement (85% recovery).',
    time: '2 days ago',
    read: false,
    priority: 'medium'
  },
  {
    id: 'p6',
    type: 'consultation',
    title: '👩‍⚕️ Doctor Consultation Request',
    message: 'Dr. Priya Sharma would like to discuss your progress and adjust your treatment plan. Please book a consultation.',
    time: '3 days ago',
    read: false,
    priority: 'high',
    actionRequired: true
  },
  {
    id: 'p7',
    type: 'prescription',
    title: '💊 New Herbal Prescription',
    message: 'Dr. Sharma has prescribed Ashwagandha tablets for stress relief. Available at reception. Take 1 tablet twice daily with warm milk.',
    time: '3 days ago',
    read: true,
    priority: 'medium'
  },
  {
    id: 'p8',
    type: 'vitals',
    title: '❤️ Daily Vitals Reminder',
    message: 'Please record your morning weight and stress level in the app. This helps us track your Dosha balance.',
    time: '5 days ago',
    read: true,
    priority: 'low'
  }
];

const doctorNotifications: Notification[] = [
  {
    id: 'd1',
    type: 'patient-update',
    title: '📋 Patient Progress Alert',
    message: 'Rajesh Kumar (ID: 001) shows excellent response to Shirodhara. Stress levels reduced by 40%. Consider advancing to next phase.',
    time: '1 hour ago',
    read: false,
    priority: 'high',
    actionRequired: true
  },
  {
    id: 'd2',
    type: 'schedule',
    title: '⏰ Session Starting Soon',
    message: 'Priya Nair\'s Udvartana session begins in 30 minutes (Room 3). Patient vitals and prep notes are ready.',
    time: '30 minutes ago',
    read: false,
    priority: 'high',
    actionRequired: true
  },
  {
    id: 'd3',
    type: 'alert',
    title: '🚨 Patient Concern',
    message: 'Rajesh Kumar reported mild nausea after yesterday\'s Virechana. Please review treatment intensity before next session.',
    time: '2 hours ago',
    read: false,
    priority: 'high',
    actionRequired: true
  },
  {
    id: 'd4',
    type: 'appointment',
    title: '📅 Schedule Update',
    message: 'Your 2:00 PM consultation with Priya Nair has been confirmed. Patient requests discussion about diet modifications.',
    time: '3 hours ago',
    read: false,
    priority: 'medium'
  },
  {
    id: 'd5',
    type: 'progress',
    title: '📊 Weekly Patient Summary',
    message: '12 patients under your care this week. 8 showing excellent progress, 3 need attention, 1 ready for discharge evaluation.',
    time: '1 day ago',
    read: true,
    priority: 'medium'
  },
  {
    id: 'd6',
    type: 'therapy',
    title: '✅ Session Completed',
    message: 'Anita Sharma\'s Nasya therapy completed successfully. Patient reported immediate relief from sinus congestion.',
    time: '1 day ago',
    read: true,
    priority: 'low'
  },
  {
    id: 'd7',
    type: 'consultation',
    title: '🩺 Peer Consultation Request',
    message: 'Dr. Arjun Reddy requests your opinion on complex Vata-Pitta imbalance case. Patient: Maya Patel (ID: 045).',
    time: '2 days ago',
    read: false,
    priority: 'medium',
    actionRequired: true
  },
  {
    id: 'd8',
    type: 'prescription',
    title: '💊 Prescription Review',
    message: 'Pharmacy requests clarification on Ashwagandha dosage for patient Rajesh Kumar. Current: 500mg twice daily.',
    time: '3 days ago',
    read: true,
    priority: 'medium'
  }
];

export function NotificationCenter({ userRole }: NotificationCenterProps) {
  const mockNotifications = userRole === 'patient' ? patientNotifications : doctorNotifications;
  const [notifications, setNotifications] = useState(mockNotifications);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;
  const urgentCount = notifications.filter(n => !n.read && n.priority === 'high').length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type: string, priority: string) => {
    const iconClass = priority === 'high' ? 'w-5 h-5' : 'w-4 h-4';
    const colorClass = priority === 'high' ? 'text-red-600' : 
                      priority === 'medium' ? 'text-orange-600' : 'text-green-600';
    
    switch (type) {
      case 'appointment':
        return <Calendar className={`${iconClass} ${colorClass}`} />;
      case 'therapy':
        return <Heart className={`${iconClass} ${colorClass}`} />;
      case 'diet':
        return <Clock className={`${iconClass} ${colorClass}`} />;
      case 'alert':
        return <AlertTriangle className={`${iconClass} text-red-600`} />;
      case 'progress':
        return <TrendingUp className={`${iconClass} ${colorClass}`} />;
      case 'patient-update':
        return <Users className={`${iconClass} ${colorClass}`} />;
      case 'schedule':
        return <Calendar className={`${iconClass} ${colorClass}`} />;
      case 'prescription':
        return <Pill className={`${iconClass} ${colorClass}`} />;
      case 'vitals':
        return <Activity className={`${iconClass} ${colorClass}`} />;
      case 'consultation':
        return <Stethoscope className={`${iconClass} ${colorClass}`} />;
      default:
        return <Bell className={`${iconClass} ${colorClass}`} />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 text-xs">Urgent</Badge>;
      case 'medium':
        return <Badge className="bg-orange-100 text-orange-800 text-xs">Important</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 text-xs">Info</Badge>;
      default:
        return null;
    }
  };

  const getNotificationTitle = (userRole: UserRole) => {
    switch (userRole) {
      case 'patient':
        return 'Your Health Updates';
      case 'doctor':
        return 'Patient Care Alerts';
      case 'admin':
        return 'System Notifications';
      default:
        return 'Notifications';
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className={`w-5 h-5 ${urgentCount > 0 ? 'text-red-600 animate-pulse' : ''}`} />
          {unreadCount > 0 && (
            <Badge 
              variant={urgentCount > 0 ? "destructive" : "secondary"}
              className={`absolute -top-1 -right-1 w-5 h-5 text-xs flex items-center justify-center p-0 ${
                urgentCount > 0 ? 'animate-pulse' : ''
              }`}
            >
              {unreadCount}
            </Badge>
          )}
          {urgentCount > 0 && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping opacity-75"></div>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <Card className="border-0 shadow-xl">
          <CardHeader className="pb-3 bg-gradient-to-r from-green-50 to-blue-50">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-green-600" />
                <span>{getNotificationTitle(userRole)}</span>
              </div>
              {unreadCount > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={markAllAsRead}
                  className="text-xs hover:bg-white/50"
                >
                  Mark all read
                </Button>
              )}
            </CardTitle>
            {urgentCount > 0 && (
              <div className="flex items-center space-x-2 text-sm">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span className="text-red-600 font-medium">
                  {urgentCount} urgent notification{urgentCount > 1 ? 's' : ''} require attention
                </span>
              </div>
            )}
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-96">
              <div className="space-y-1">
                {notifications
                  .sort((a, b) => {
                    // Sort by priority (high first), then by read status (unread first)
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                      return priorityOrder[b.priority] - priorityOrder[a.priority];
                    }
                    return (!a.read ? 1 : 0) - (!b.read ? 1 : 0);
                  })
                  .map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b cursor-pointer hover:bg-muted/50 transition-all duration-200 ${
                      !notification.read 
                        ? notification.priority === 'high' 
                          ? 'bg-red-50 border-l-4 border-l-red-500' 
                          : 'bg-blue-50 border-l-4 border-l-blue-500'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="mt-1 flex-shrink-0">
                        {getNotificationIcon(notification.type, notification.priority)}
                      </div>
                      <div className="flex-1 space-y-2 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-sm ${!notification.read ? 'font-medium' : 'font-normal'} line-clamp-1`}>
                            {notification.title}
                          </p>
                          <div className="flex items-center space-x-1 flex-shrink-0">
                            {getPriorityBadge(notification.priority)}
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">
                            {notification.time}
                          </p>
                          {notification.actionRequired && (
                            <Badge variant="outline" className="text-xs bg-yellow-50 text-yellow-800 border-yellow-300">
                              Action Required
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            {notifications.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No notifications</p>
                <p className="text-xs mt-1">You're all caught up!</p>
              </div>
            )}
            
            {notifications.length > 0 && (
              <div className="p-3 border-t bg-gray-50 text-center">
                <p className="text-xs text-muted-foreground">
                  {userRole === 'patient' 
                    ? 'Stay on track with your healing journey! 🌿' 
                    : 'Caring for your patients with excellence 👩‍⚕️'
                  }
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}