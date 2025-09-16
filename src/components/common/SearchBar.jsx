import React, { useState, useEffect, useRef } from 'react';
import { Button, Card } from '../ui';

const SearchBar = ({
  placeholder = 'Buscar...',
  value = '',
  onChange,
  onSearch,
  onClear,
  size = 'md',
  variant = 'default', // 'default' | 'filled' | 'outlined'
  showSearchButton = true,
  showClearButton = true,
  suggestions = [],
  showSuggestions = false,
  onSuggestionClick,
  disabled = false,
  loading = false,
  debounceMs = 300,
  className = '',
  icon = 'fas fa-search',
  autoFocus = false,
  maxSuggestions = 5
}) => {
  const [searchValue, setSearchValue] = useState(value);
  const [showSuggestionsDropdown, setShowSuggestionsDropdown] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Configuraciones de tamaño
  const sizeConfig = {
    sm: {
      input: 'px-3 py-2 text-sm',
      button: 'px-3 py-2',
      icon: 'text-sm'
    },
    md: {
      input: 'px-4 py-3 text-base',
      button: 'px-4 py-3',
      icon: 'text-base'
    },
    lg: {
      input: 'px-5 py-4 text-lg',
      button: 'px-5 py-4',
      icon: 'text-lg'
    }
  };

  // Configuraciones de variante
  const variantConfig = {
    default: {
      container: 'border border-gray-300 rounded-lg bg-white focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500',
      input: 'bg-transparent'
    },
    filled: {
      container: 'bg-gray-100 rounded-lg border border-transparent focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-500',
      input: 'bg-transparent'
    },
    outlined: {
      container: 'border-2 border-gray-300 rounded-lg bg-white focus-within:border-orange-500',
      input: 'bg-transparent'
    }
  };

  const currentSize = sizeConfig[size] || sizeConfig.md;
  const currentVariant = variantConfig[variant] || variantConfig.default;

  // Efecto para auto-focus
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Debounce para el valor de búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(searchValue);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [searchValue, debounceMs]);

  // Llamar onChange cuando cambie el valor debounced
  useEffect(() => {
    if (onChange && debouncedValue !== value) {
      onChange(debouncedValue);
    }
  }, [debouncedValue, onChange, value]);

  // Sincronizar con prop value
  useEffect(() => {
    setSearchValue(value);
  }, [value]);

  // Cerrar sugerencias al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestionsDropdown(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Manejar cambio en el input
  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setSearchValue(newValue);
    
    // Mostrar sugerencias si hay texto y sugerencias disponibles
    if (showSuggestions && newValue.trim() && suggestions.length > 0) {
      setShowSuggestionsDropdown(true);
      setHighlightedIndex(-1);
    } else {
      setShowSuggestionsDropdown(false);
    }
  };

  // Manejar teclas especiales
  const handleKeyDown = (e) => {
    if (!showSuggestionsDropdown || suggestions.length === 0) {
      if (e.key === 'Enter') {
        handleSearch();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < Math.min(suggestions.length, maxSuggestions) - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0) {
          handleSuggestionClick(suggestions[highlightedIndex], highlightedIndex);
        } else {
          handleSearch();
        }
        break;
      case 'Escape':
        setShowSuggestionsDropdown(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  // Manejar búsqueda
  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchValue);
    }
    setShowSuggestionsDropdown(false);
  };

  // Limpiar búsqueda
  const handleClear = () => {
    setSearchValue('');
    setShowSuggestionsDropdown(false);
    setHighlightedIndex(-1);
    
    if (onClear) {
      onClear();
    }
    if (onChange) {
      onChange('');
    }
    
    inputRef.current?.focus();
  };

  // Manejar click en sugerencia
  const handleSuggestionClick = (suggestion, index) => {
    const suggestionText = typeof suggestion === 'string' ? suggestion : suggestion.text || suggestion.label;
    setSearchValue(suggestionText);
    setShowSuggestionsDropdown(false);
    setHighlightedIndex(-1);
    
    if (onSuggestionClick) {
      onSuggestionClick(suggestion, index);
    }
    if (onChange) {
      onChange(suggestionText);
    }
  };

  // Filtrar y limitar sugerencias
  const filteredSuggestions = suggestions
    .filter(suggestion => {
      const suggestionText = typeof suggestion === 'string' ? suggestion : suggestion.text || suggestion.label;
      return suggestionText.toLowerCase().includes(searchValue.toLowerCase());
    })
    .slice(0, maxSuggestions);

  return (
    <div className={`relative ${className}`} ref={suggestionsRef}>
      {/* Container principal */}
      <div className={`
        flex items-center 
        ${currentVariant.container}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        transition-all duration-200
      `}>
        {/* Icono de búsqueda */}
        <div className={`flex items-center justify-center px-3 ${currentSize.icon} text-gray-400`}>
          {loading ? (
            <i className="fas fa-spinner fa-spin"></i>
          ) : (
            <i className={icon}></i>
          )}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={searchValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (showSuggestions && searchValue.trim() && suggestions.length > 0) {
              setShowSuggestionsDropdown(true);
            }
          }}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            flex-1 outline-none border-none
            ${currentSize.input}
            ${currentVariant.input}
            ${disabled ? 'cursor-not-allowed' : ''}
          `}
        />

        {/* Botón de limpiar */}
        {showClearButton && searchValue && !loading && (
          <button
            onClick={handleClear}
            className="flex items-center justify-center px-2 text-gray-400 hover:text-gray-600 transition-colors"
            type="button"
          >
            <i className="fas fa-times"></i>
          </button>
        )}

        {/* Botón de búsqueda */}
        {showSearchButton && (
          <Button
            onClick={handleSearch}
            disabled={disabled || loading}
            variant="primary"
            size={size}
            className="ml-2 rounded-l-none"
            icon={loading ? 'fas fa-spinner fa-spin' : 'fas fa-search'}
          />
        )}
      </div>

      {/* Dropdown de sugerencias */}
      {showSuggestionsDropdown && filteredSuggestions.length > 0 && (
        <Card className="absolute top-full left-0 right-0 mt-1 py-2 z-50 max-h-64 overflow-y-auto">
          {filteredSuggestions.map((suggestion, index) => {
            const suggestionText = typeof suggestion === 'string' ? suggestion : suggestion.text || suggestion.label;
            const suggestionDescription = typeof suggestion === 'object' ? suggestion.description : null;
            const suggestionIcon = typeof suggestion === 'object' ? suggestion.icon : null;
            
            return (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion, index)}
                className={`
                  w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors
                  ${index === highlightedIndex ? 'bg-orange-50 text-orange-600' : 'text-gray-900'}
                `}
              >
                <div className="flex items-center space-x-3">
                  {suggestionIcon && (
                    <i className={`${suggestionIcon} text-gray-400 ${currentSize.icon}`}></i>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{suggestionText}</div>
                    {suggestionDescription && (
                      <div className="text-sm text-gray-500 truncate">{suggestionDescription}</div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </Card>
      )}
    </div>
  );
};

// Componente de búsqueda rápida con filtros predefinidos
export const QuickSearch = ({ 
  filters = [], 
  activeFilter, 
  onFilterChange,
  searchProps = {},
  className = ''
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {/* Filtros */}
      {filters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.map((filter, index) => (
            <button
              key={filter.id || index}
              onClick={() => onFilterChange && onFilterChange(filter, index)}
              className={`
                px-3 py-1 rounded-full text-sm font-medium transition-colors
                ${activeFilter === filter.id || activeFilter === index
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {filter.icon && <i className={`${filter.icon} mr-1`}></i>}
              {filter.label}
              {filter.count !== undefined && (
                <span className="ml-1 opacity-75">({filter.count})</span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Barra de búsqueda */}
      <SearchBar {...searchProps} />
    </div>
  );
};

// Hook personalizado para búsqueda con estado
export const useSearch = (initialValue = '', debounceMs = 300) => {
  const [searchQuery, setSearchQuery] = useState(initialValue);
  const [debouncedQuery, setDebouncedQuery] = useState(initialValue);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setIsSearching(false);
    }, debounceMs);

    if (searchQuery !== debouncedQuery) {
      setIsSearching(true);
    }

    return () => clearTimeout(timer);
  }, [searchQuery, debounceMs, debouncedQuery]);

  return {
    searchQuery,
    debouncedQuery,
    isSearching,
    setSearchQuery,
    clearSearch: () => setSearchQuery('')
  };
};

export default SearchBar;