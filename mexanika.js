
        document.addEventListener('DOMContentLoaded', function() {
            const selectHeader = document.getElementById('selectHeader');
            const optionsContainer = document.getElementById('optionsContainer');
            const options = document.querySelectorAll('.option');
            const selectedValue = document.querySelector('.selected-value');

            // Открытие/закрытие списка
            selectHeader.addEventListener('click', function() {
                selectHeader.classList.toggle('open');
                optionsContainer.classList.toggle('open');
            });

            // Выбор версии
            options.forEach(option => {
                option.addEventListener('click', function() {
                    // Убираем выделение у всех остальных
                    options.forEach(opt => opt.classList.remove('selected'));
// Добавляем выделение выбранной версии
                    this.classList.add('selected');
                    
                    // выводим значение версии
                    selectedValue.textContent = this.textContent;
                    
                    // Закрываем список
                    selectHeader.classList.remove('open');
                    optionsContainer.classList.remove('open');
                    
                    // Сохранить выбранное значение
                    const selectedVersion = this.getAttribute('data-value');
                    console.log('Выбрана версия:', selectedVersion);
                });
            });

            // Закрытие списка при клике вне его области
            document.addEventListener('click', function(event) {
                if (!selectHeader.contains(event.target) && !optionsContainer.contains(event.target)) {
                    selectHeader.classList.remove('open');
                    optionsContainer.classList.remove('open');
                }
            });
        });