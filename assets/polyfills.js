/* Fallbacks for the browser features this app uses, for TV browsers that do
   not ship them. Loaded before the app in the TV build only. */
(function () {
  var element = window.Element && window.Element.prototype

  if (element) {
    if (!element.replaceChildren) {
      element.replaceChildren = function () {
        while (this.firstChild) this.removeChild(this.firstChild)
        for (var i = 0; i < arguments.length; i += 1) this.append(arguments[i])
      }
    }

    if (!element.append) {
      element.append = function () {
        for (var i = 0; i < arguments.length; i += 1) {
          var value = arguments[i]
          var node =
            typeof value === 'object' && value !== null && typeof value.nodeType === 'number'
              ? value
              : this.ownerDocument.createTextNode(String(value))
          this.appendChild(node)
        }
      }
    }

    if (!element.remove) {
      element.remove = function () {
        if (this.parentNode) this.parentNode.removeChild(this)
      }
    }
  }

  if (!Array.prototype.includes) {
    Object.defineProperty(Array.prototype, 'includes', {
      configurable: true,
      writable: true,
      value: function (value, start) {
        var length = Number(this.length) || 0
        var i = Number(start) || 0
        i = i < 0 ? Math.max(0, length + Math.ceil(i)) : Math.floor(i)
        for (; i < length; i += 1) {
          if (this[i] === value || (this[i] !== this[i] && value !== value)) return true
        }
        return false
      },
    })
  }

  if (window.NodeList && window.Symbol && Symbol.iterator && !NodeList.prototype[Symbol.iterator]) {
    Object.defineProperty(NodeList.prototype, Symbol.iterator, {
      configurable: true,
      writable: true,
      value: Array.prototype[Symbol.iterator],
    })
  }
})()
