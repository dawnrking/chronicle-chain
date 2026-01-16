/**
 * 中国历史数据库 - 统一导出
 */

export { dynasties, getDynastyById } from './dynastiesData.js';
export { emperors, getEmperorsByDynasty, getEmperorById } from './emperorsData.js';
export { events, getEventsByDynasty, getEventById, getPendingEvents } from './eventsData.js';
export { figures, getFiguresByDynasty, getFigureById, getFiguresByCategory, getPendingFigures } from './figuresData.js';

// 获取所有待补充内容
export function getAllPendingContent() {
  const { getPendingEvents } = require('./eventsData.js');
  const { getPendingFigures } = require('./figuresData.js');
  
  return {
    events: getPendingEvents(),
    figures: getPendingFigures()
  };
}
