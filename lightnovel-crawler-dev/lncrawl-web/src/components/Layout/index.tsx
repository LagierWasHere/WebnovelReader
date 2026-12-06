import { Avatar, Divider, Flex, Grid, Layout, Select, Typography } from 'antd';
import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { MainLayoutSidebar } from './sidebar';
import { APP_THEME_OPTIONS, type AppThemeName } from '@/utils/theme';
import { useAppTheme } from '@/utils/ThemeProvider';

export const MainLayout: React.FC<any> = () => {
  const navigate = useNavigate();
  const { md } = Grid.useBreakpoint();
  const { themeName, setThemeName } = useAppTheme();
  const [overlay, setOverlay] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout>
      <Layout.Sider
        theme={themeName === 'light' ? 'light' : 'dark'}
        breakpoint="md"
        collapsedWidth={0}
        width={250}
        collapsed={collapsed}
        onCollapse={(collapsed, type) => {
          setCollapsed(collapsed);
          if (type === 'responsive') {
            setOverlay(collapsed);
          }
        }}
        zeroWidthTriggerStyle={{
          top: '0',
        }}
        style={
          overlay
            ? {
                zIndex: 1000,
                top: 0,
                bottom: 0,
                position: 'absolute',
                boxShadow: '0 5px 10px #000',
              }
            : {
                height: '100vh',
              }
        }
      >
        <MainLayoutSidebar onChange={() => setCollapsed(overlay)} />
      </Layout.Sider>
      <Layout.Content
        style={{
          height: '100vh',
          overflow: 'auto',
          padding: md ? 20 : 10,
          paddingBottom: md ? 50 : 100,
        }}
        onClickCapture={() => setCollapsed(overlay)}
      >
        <Flex
          justify="flex-end"
          align="center"
          gap={8}
          style={{ marginBottom: 8 }}
        >
          <Typography.Text type="secondary">App theme</Typography.Text>
          <Select<AppThemeName>
            aria-label="App theme"
            value={themeName}
            options={APP_THEME_OPTIONS}
            onChange={setThemeName}
            size="small"
            style={{ width: 130 }}
          />
        </Flex>
        <div
          style={{
            margin: '0 auto',
            maxWidth: 1200,
            minHeight: 'calc(100% - 25px)',
            opacity: overlay && !collapsed ? '0.5' : undefined,
            pointerEvents: overlay && !collapsed ? 'none' : undefined,
            transition: 'all 0.2s ease-in-out',
          }}
        >
          {!md && (
            <>
              <Typography.Title
                level={4}
                style={{ margin: 0, textAlign: 'center' }}
                onClick={() => navigate('/')}
              >
                <Avatar
                  shape="square"
                  src="/lncrawl.svg"
                  size={28}
                  style={{ marginBottom: 5 }}
                />
                Lightnovel Crawler
              </Typography.Title>
              <Divider size="small" />
            </>
          )}
          <Outlet />
        </div>
      </Layout.Content>
    </Layout>
  );
};
