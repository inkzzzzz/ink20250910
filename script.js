// 添加动态交互效果
document.addEventListener('DOMContentLoaded', () => {
    console.log('简历页面加载完成！');
    
    // 为每个部分添加点击展开/折叠效果
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const heading = section.querySelector('h2');
        const content = section.querySelector('ul');
        
        heading.style.cursor = 'pointer';
        heading.addEventListener('click', () => {
            content.style.display = content.style.display === 'none' ? 'block' : 'none';
        });
    });
});